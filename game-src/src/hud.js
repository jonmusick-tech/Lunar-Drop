import * as THREE from 'three';
import { COMMODITIES, UPGRADES, UPGRADE_COST, WEAPONS, WORLD } from './config.js';
import { clamp } from './noise.js';

const CAM = ['CHASE', 'NOSE', 'TACTICAL'];

export class HUD {
  constructor(game) {
    this.game = game;
    this.lines = [];
    this.toastT = 0;
    this.radar = document.getElementById('radar').getContext('2d');
    this.compass = document.getElementById('compass').getContext('2d');
    this.mapCtx = document.getElementById('map-canvas').getContext('2d');
    this.mapImageReady = false;
    document.getElementById('terminal').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      game.terminalAction(btn.dataset.act, btn.dataset.key || null);
    });
    document.getElementById('map-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-colony]');
      if (!btn) return;
      game.setWaypoint(btn.dataset.colony);
      this.renderMapList();
    });
    document.getElementById('weapon-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-weapon]');
      if (!btn) return;
      game.selectWeapon(Number(btn.dataset.weapon));
    });
    document.getElementById('map-canvas').addEventListener('click', (e) => {
      const canvas = e.currentTarget;
      const rect = canvas.getBoundingClientRect();
      const u = (e.clientX - rect.left) / rect.width;
      const v = (e.clientY - rect.top) / rect.height;
      const span = WORLD * 0.86;
      game.pickMap(u * span - span / 2, v * span - span / 2);
      this.renderMapList();
    });
  }

  radio(text) {
    this.lines.unshift(text);
    this.lines.length = Math.min(5, this.lines.length);
    document.getElementById('radio').innerHTML = this.lines.map((line) => `<div>${line}</div>`).join('');
  }

  toast(text) {
    const el = document.getElementById('toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this.toastT);
    this.toastT = setTimeout(() => el.classList.remove('show'), 2200);
  }

  setPlaying(on) {
    document.body.classList.toggle('playing', on);
    document.getElementById('hud').hidden = !on;
    document.getElementById('weapon-bar').hidden = !on;
    document.getElementById('menu').hidden = on;
    if (!on) document.body.classList.remove('ui-open');
  }

  syncChrome(game) {
    document.getElementById('map-screen').hidden = !game.mapOpen;
    document.getElementById('terminal').hidden = !game.terminalOpen;
    document.getElementById('help').hidden = !game.helpOpen;
    document.getElementById('pause-screen').hidden = !game.paused;
    const pauseScore = document.getElementById('pause-score');
    if (pauseScore) pauseScore.textContent = `SCORE ${String(game.score).padStart(6, '0')}  ·  HIGH ${String(game.highScore).padStart(6, '0')}`;
    const howto = document.getElementById('howto');
    if (howto) howto.hidden = !game.howtoOpen;
    document.getElementById('fatal').hidden = game.mode !== 'dead';
    const uiOpen = game.mapOpen || game.terminalOpen || game.helpOpen || game.howtoOpen || game.paused;
    document.body.classList.toggle('ui-open', uiOpen || game.victoryOpen);
    const victory = document.getElementById('victory');
    if (victory) victory.hidden = !game.victoryOpen;
    const weaponBar = document.getElementById('weapon-bar');
    if (weaponBar && game.mode === 'fly') weaponBar.hidden = uiOpen;
    document.getElementById('nose-readout').hidden = game.cameraMode !== 1 || game.mode !== 'fly';
    const mute = game.audio.toastText ? game.audio.toastText() : (game.audio.muted ? 'AUDIO OFF' : 'AUDIO ON');
    document.querySelectorAll('[data-mute]').forEach((b) => {
      b.textContent = b.id === 'btn-mute' ? game.audio.label() : mute;
    });
    const tiltBtn = document.getElementById('btn-tilt');
    if (tiltBtn) tiltBtn.classList.toggle('on', Boolean(game.input.tiltOn));
  }

  update(game) {
    const ship = game.ship;
    document.getElementById('score-val').textContent = String(game.score).padStart(6, '0');
    document.getElementById('credits-val').textContent = String(game.credits);
    document.getElementById('shield-bar').style.width = `${(ship.shield / ship.shieldMax) * 100}%`;
    document.getElementById('hull-bar').style.width = `${(ship.hull / ship.hullMax) * 100}%`;
    const wpn = WEAPONS[game.weapon - 1] || WEAPONS[0];
    document.getElementById('wpn-label').textContent = `${wpn.id} ${wpn.name}`;
    const heatOrCd = wpn.key === 'missile'
      ? 1 - clamp(game.missileCd / Math.max(0.01, wpn.interval), 0, 1)
      : wpn.key === 'emp'
        ? 1 - clamp(game.empCd / Math.max(0.01, wpn.interval), 0, 1)
        : clamp(game.heat, 0, 1);
    document.getElementById('heat-bar').style.width = `${(wpn.key === 'pulse' || wpn.key === 'plasma' ? clamp(game.heat, 0, 1) : heatOrCd) * 100}%`;
    document.getElementById('missile-val').textContent = `${game.missiles}/${game.missileMax()}`;
    document.querySelectorAll('#weapon-bar [data-weapon]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.weapon) === game.weapon);
    });
    const combatBtn = document.getElementById('btn-combat');
    if (combatBtn) {
      combatBtn.classList.toggle('on', game.combatMode);
      combatBtn.classList.toggle('cue', game.combatCue && !game.combatMode);
    }
    document.getElementById('combat-banner').hidden = !game.combatMode || game.mode !== 'fly';
    document.getElementById('cargo-val').textContent = `${game.cargoUsed()}/${game.cargoCap()}`;
    document.getElementById('cam-val').textContent = game.combatMode ? 'COMBAT' : CAM[game.cameraMode];
    const agl = Math.max(0, game.lastAgl || 0);
    document.getElementById('alt-val').textContent = String(Math.round(agl * 4));
    const spd = Math.hypot(ship.velocity.x, ship.velocity.z) * 4;
    document.getElementById('spd-val').textContent = String(Math.round(spd));
    const vsi = ship.velocity.y * 4;
    document.getElementById('vsi-val').textContent = `${vsi >= 0 ? '+' : ''}${Math.round(vsi)}`;
    let hdg = THREE_deg(ship.yaw);
    document.getElementById('hdg-val').textContent = String(hdg).padStart(3, '0');
    document.getElementById('hover-ind').textContent = ship.hoverLock ? 'HOVER' : 'FREE';
    document.getElementById('hover-ind').classList.toggle('off', !ship.hoverLock);
    document.getElementById('nose-readout').textContent = `PITCH ${Math.round(THREE.MathUtils.radToDeg(ship.pitch))}  ROLL ${Math.round(THREE.MathUtils.radToDeg(ship.roll))}`;
    document.getElementById('prompt').textContent = game.prompt || '';
    document.getElementById('warning').textContent = game.warning || '';
    document.getElementById('dmg').classList.toggle('on', ship.hull < ship.hullMax * 0.35 || ship.shieldFlash > 0.4);
    document.getElementById('crosshair').classList.toggle('hit', game.hitFlash > 0);
    const hitMark = document.getElementById('hit-marker');
    if (hitMark) hitMark.hidden = !(game.hitFlash > 0);
    const wp = game.waypointColony();
    document.getElementById('mission-line').textContent = wp ? `NAV ${wp.name}` : 'NO WAYPOINT';
    const stab = game.sites.colonies.filter((c) => c.stabilized).length;
    const stabEl = document.getElementById('stabilize-line');
    if (stabEl) stabEl.textContent = `${stab} / 8 COLONIES STABILIZED`;
    this.drawColonyHealth(game);
    const lock = game.lock;
    const lockEl = document.getElementById('lock');
    const leadEl = document.getElementById('lead-reticle');
    const arrowEl = document.getElementById('offscreen-arrow');
    const hudRoot = lockEl.parentElement;
    if (lock && lock.alive && game.mode === 'fly') {
      const dist = Math.hypot(
        lock.x - ship.group.position.x,
        lock.y - ship.group.position.y,
        lock.z - ship.group.position.z,
      );
      const p = project(lock, game.camera, hudRoot);
      if (p) {
        lockEl.hidden = false;
        lockEl.style.left = `${p.x}px`;
        lockEl.style.top = `${p.y}px`;
        document.getElementById('lock-meta').textContent = `${lock.id}  ${Math.round(dist * 4)}m`;
        document.getElementById('lock-hp').firstElementChild.style.width = `${clamp(lock.hp / lock.maxHp, 0, 1) * 100}%`;
        document.getElementById('target-read').textContent = `${lock.id}  ${Math.round(lock.hp)} HP  ${Math.round(dist * 4)}m`;
      } else {
        lockEl.hidden = true;
        document.getElementById('target-read').textContent = `${lock.id}  OFF SCREEN`;
      }
      if (game.combatMode) {
        const lead = {
          x: lock.x + (lock.vx || 0) * 0.35,
          y: lock.y,
          z: lock.z + (lock.vz || 0) * 0.35,
        };
        const lp = project(lead, game.camera, hudRoot);
        if (lp) {
          leadEl.hidden = false;
          leadEl.style.left = `${lp.x}px`;
          leadEl.style.top = `${lp.y}px`;
        } else leadEl.hidden = true;
      } else leadEl.hidden = true;
    } else {
      lockEl.hidden = true;
      leadEl.hidden = true;
      document.getElementById('target-read').textContent = 'NO LOCK';
    }
    const nearest = game.combat && game.mode === 'fly' ? game.combat.nearestHostile(ship, 520) : null;
    if (nearest && (game.combatMode || game.combatCue)) {
      const np = project(nearest, game.camera, hudRoot);
      if (!np) {
        const edge = offscreenPoint(nearest, game.camera, hudRoot);
        arrowEl.hidden = false;
        arrowEl.style.left = `${edge.x}px`;
        arrowEl.style.top = `${edge.y}px`;
        arrowEl.style.transform = `translate(-50%, -50%) rotate(${edge.rot}deg)`;
      } else arrowEl.hidden = true;
    } else arrowEl.hidden = true;
    this.drawRadar(game);
    this.drawCompass(game);
    if (game.mapOpen) this.drawMap(game);
    if (game.terminalOpen) this.liveTerminal(game);
    const hint = document.getElementById('hint');
    hint.hidden = game.missionTime > 14 || game.helpOpen || game.howtoOpen;
    const landBtn = document.getElementById('touch-land');
    if (landBtn) {
      const pad = game.sites.padUnder(ship.group.position.x, ship.group.position.z)
        || game.sites.colonies.find((c) => Math.hypot(c.padX - ship.group.position.x, c.padZ - ship.group.position.z) < 42);
      const near = Boolean(pad) && game.mode === 'fly' && !game.terminalOpen && (game.lastAgl < 48 || ship.landed);
      landBtn.hidden = !near;
    }
    const evaBtn = document.getElementById('touch-eva');
    if (evaBtn) {
      const eva = game.evaTarget && game.evaTarget();
      evaBtn.hidden = !(eva && game.mode === 'fly' && !game.terminalOpen && game.ship.landed && !game.evaActive);
    }
    const tractorBtn = document.getElementById('touch-tractor');
    if (tractorBtn) {
      const range = 16 + game.upgrades.tractor * 7;
      const wreck = game.sites.nearestWreck(ship.group.position.x, ship.group.position.z, range + 10);
      const dist = wreck ? Math.hypot(wreck.x - ship.group.position.x, wreck.z - ship.group.position.z) : Infinity;
      const inRange = Boolean(wreck) && dist <= range && game.mode === 'fly' && !game.terminalOpen;
      const pulling = inRange && (game.input.touchHeld.has('tractor') || game.input.tractorLatch || game.input.keys.has('KeyT') || ship.landed);
      tractorBtn.classList.toggle('ready', inRange && !pulling);
      tractorBtn.classList.toggle('on', pulling);
      tractorBtn.classList.toggle('held', pulling || game.input.touchHeld.has('tractor'));
    }
  }

  drawRadar(game) {
    const ctx = this.radar;
    const w = 180;
    const h = 180;
    const cx = 90;
    const cy = 90;
    const rim = 78;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 84, 0, Math.PI * 2);
    ctx.clip();
    const globe = ctx.createRadialGradient(cx - 18, cy - 22, 8, cx, cy, 86);
    globe.addColorStop(0, 'rgba(70, 140, 160, 0.55)');
    globe.addColorStop(0.45, 'rgba(10, 32, 42, 0.94)');
    globe.addColorStop(1, 'rgba(2, 8, 12, 0.98)');
    ctx.fillStyle = globe;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(140, 220, 240, 0.28)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 22 * i, 18 * i, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(cx, cy, 70, 28, 0, 0, Math.PI * 2);
    ctx.stroke();
    const sweep = (performance.now() / 900) % (Math.PI * 2);
    ctx.strokeStyle = 'rgba(160, 245, 255, 0.55)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.sin(sweep) * 80, cy - Math.cos(sweep) * 80);
    ctx.stroke();
    const range = 980;
    const ship = game.ship;
    const yaw = ship.yaw;
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const plot = (x, z, clampRim) => {
      const dx = x - ship.group.position.x;
      const dz = z - ship.group.position.z;
      const right = dx * cos + dz * sin;
      const ahead = dx * sin - dz * cos;
      let px = cx + (right / range) * rim;
      let py = cy - (ahead / range) * rim;
      const dist = Math.hypot(px - cx, py - cy);
      let clamped = false;
      if (clampRim && dist > rim - 4) {
        const s = (rim - 4) / dist;
        px = cx + (px - cx) * s;
        py = cy + (py - cy) * s;
        clamped = true;
      }
      return { px, py, dist, clamped };
    };
    const pulse = 0.55 + 0.45 * Math.sin(performance.now() / 180);
    for (const c of game.sites.colonies) {
      const p = plot(c.padX, c.padZ, true);
      const vital = Math.min(c.o2, c.power, c.supplies);
      ctx.save();
      ctx.translate(p.px, p.py);
      if (c.stabilized) {
        ctx.strokeStyle = '#d4ff7a';
        ctx.fillStyle = '#7dffb0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (c.failed || vital <= 0) {
        ctx.strokeStyle = '#c45a52';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-4, -4);
        ctx.lineTo(4, 4);
        ctx.moveTo(4, -4);
        ctx.lineTo(-4, 4);
        ctx.stroke();
      } else if (vital < 50) {
        ctx.fillStyle = vital < 25 ? `rgba(255, 80, 60, ${pulse})` : `rgba(255, 176, 58, ${pulse})`;
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#7dffa8';
        ctx.beginPath();
        ctx.arc(0, 0, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    for (const wreck of game.sites.wrecks) {
      if (wreck.salvaged || wreck.active === false) continue;
      const p = plot(wreck.x, wreck.z, false);
      if (p.dist > rim) continue;
      ctx.fillStyle = wreck.loot && wreck.loot.genesis ? '#ffe08a' : '#9fffff';
      ctx.beginPath();
      ctx.arc(p.px, p.py, wreck.darkSide ? 3.1 : 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const e of game.combat.enemies) {
      if (!e.alive) continue;
      const p = plot(e.x, e.z, false);
      if (p.dist > rim) continue;
      ctx.fillStyle = '#ff4b4b';
      ctx.beginPath();
      ctx.moveTo(p.px, p.py - 4);
      ctx.lineTo(p.px + 3.4, p.py + 3);
      ctx.lineTo(p.px - 3.4, p.py + 3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(180, 245, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 16);
    ctx.lineTo(cx - 11, cy + 10);
    ctx.lineTo(cx + 11, cy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8fbff';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 9);
    ctx.lineTo(cx - 5, cy + 8);
    ctx.lineTo(cx + 5, cy + 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(170, 235, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 84, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawColonyHealth(game) {
    const el = document.getElementById('colony-health');
    if (!el) return;
    const c = game.focusColony;
    if (!c || game.mode !== 'fly' || game.terminalOpen || game.mapOpen) {
      el.hidden = true;
      return;
    }
    const vital = Math.min(c.o2, c.power, c.supplies);
    const status = c.stabilized ? 'STABILIZED' : c.failed ? 'FAILED' : vital < 30 ? 'DISTRESS' : 'LIVE';
    el.hidden = false;
    el.innerHTML = `<b>${c.name}</b><span>${status} · ${Math.round(vital)}%</span>
      <span class="mini-bars">
        <span><i style="width:${c.o2}%;background:#7ee7ff"></i></span>
        <span><i style="width:${c.power}%;background:#ffb03a"></i></span>
        <span><i style="width:${c.supplies}%;background:#7dffa8"></i></span>
      </span>`;
  }

  drawCompass(game) {
    const ctx = this.compass;
    const w = 520;
    const h = 42;
    ctx.clearRect(0, 0, w, h);
    const yawDeg = THREE_deg(game.ship.yaw);
    ctx.strokeStyle = 'rgba(150, 220, 235, 0.45)';
    ctx.fillStyle = '#d7f6ff';
    ctx.font = '11px Share Tech Mono, monospace';
    ctx.textAlign = 'center';
    const labels = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    for (let deg = -180; deg <= 540; deg += 15) {
      let delta = deg - yawDeg;
      delta = ((delta + 540) % 360) - 180;
      const x = w / 2 + delta * 2.4;
      if (x < 0 || x > w) continue;
      ctx.beginPath();
      ctx.moveTo(x, deg % 45 === 0 ? 8 : 16);
      ctx.lineTo(x, 24);
      ctx.stroke();
      if (deg % 45 === 0) {
        const name = labels[((Math.round(deg / 45) % 8) + 8) % 8];
        ctx.fillText(name, x, 38);
      }
    }
    const wp = game.waypointColony();
    if (wp) {
      const bearing = bearingDeg(game.ship, wp.padX, wp.padZ);
      let delta = bearing - yawDeg;
      delta = ((delta + 540) % 360) - 180;
      const x = w / 2 + delta * 2.4;
      ctx.fillStyle = '#ffb03a';
      ctx.beginPath();
      ctx.moveTo(x, 4);
      ctx.lineTo(x - 5, 12);
      ctx.lineTo(x + 5, 12);
      ctx.fill();
    }
    ctx.fillStyle = '#ffb03a';
    ctx.fillRect(w / 2 - 1, 0, 2, 16);
  }

  drawMap(game) {
    const canvas = document.getElementById('map-canvas');
    const ctx = this.mapCtx;
    const w = canvas.width;
    const h = canvas.height;
    if (game.terrain.mapCanvas) ctx.drawImage(game.terrain.mapCanvas, 0, 0, w, h);
    const span = WORLD * 0.86;
    const pt = (x, z) => [(x / span + 0.5) * w, (z / span + 0.5) * h];
    for (const c of game.sites.colonies) {
      const [x, y] = pt(c.x, c.z);
      const vital = Math.min(c.o2, c.power, c.supplies);
      ctx.fillStyle = c.stabilized ? '#b6ff7a' : c.failed ? '#8a4038' : vital < 25 ? '#ff5d45' : vital < 50 ? '#ffb03a' : '#8dffe0';
      ctx.beginPath();
      ctx.arc(x, y, game.waypointId === c.id ? 7 : 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '12px Share Tech Mono, monospace';
      ctx.fillText(c.stabilized ? `${c.name} STABILIZED` : c.name, x + 8, y - 6);
    }
    for (const wreck of game.sites.wrecks) {
      if (wreck.salvaged || wreck.active === false) continue;
      const [x, y] = pt(wreck.x, wreck.z);
      if (wreck.loot && wreck.loot.genesis) {
        ctx.fillStyle = '#ffe08a';
        ctx.beginPath();
        ctx.moveTo(x, y - 5);
        ctx.lineTo(x + 4, y);
        ctx.lineTo(x, y + 5);
        ctx.lineTo(x - 4, y);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = wreck.darkSide ? '#ff8a4a' : '#b8ffff';
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }
    }
    const mapStab = document.getElementById('map-stabilize');
    if (mapStab) {
      const n = game.sites.colonies.filter((c) => c.stabilized).length;
      mapStab.textContent = `${n} / 8 COLONIES STABILIZED`;
    }
    const [px, py] = pt(game.ship.group.position.x, game.ship.group.position.z);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(game.ship.yaw);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(5, 7);
    ctx.lineTo(-5, 7);
    ctx.fill();
    ctx.restore();
  }

  renderMapList() {
    const game = this.game;
    const root = document.getElementById('map-list');
    root.innerHTML = game.sites.colonies.map((c) => {
      const vital = Math.min(c.o2, c.power, c.supplies);
      const cls = c.stabilized ? 'ok' : vital < 25 ? 'bad' : vital < 50 ? 'warn' : 'ok';
      const label = c.stabilized ? 'STABILIZED' : `${Math.round(vital)}%`;
      return `<button type="button" class="colony-row ${game.waypointId === c.id ? 'active' : ''}" data-colony="${c.id}">
        <span><b>${c.name}</b><br><small>${c.role}</small></span>
        <span class="vital ${cls}">${label}</span>
        <span class="mini-bars">
          <span><i style="width:${c.o2}%;background:#7ee7ff"></i></span>
          <span><i style="width:${c.power}%;background:#ffb03a"></i></span>
          <span><i style="width:${c.supplies}%;background:#7dffa8"></i></span>
        </span>
      </button>`;
    }).join('');
  }

  renderTerminal(game) {
    const c = game.docked;
    const root = document.getElementById('terminal-body');
    if (!c) {
      root.innerHTML = '';
      return;
    }
    const vital = Math.min(c.o2, c.power, c.supplies);
    const rows = COMMODITIES.map((item) => {
      const sell = game.sellPrice(c, item.key);
      const buy = game.buyPrice(c, item.key);
      return `<div class="trade-row">
        <b>${item.name}<small class="trade-note">${item.unit}</small></b>
        <span>HOLD ${game.cargo[item.key] || 0} · STOCK ${c.stock[item.key] || 0}<small class="trade-note">${item.blurb}</small></span>
        <button type="button" data-act="buy" data-key="${item.key}">BUY ${buy}</button>
        <button type="button" data-act="sell" data-key="${item.key}">SELL ${sell}</button>
        <button type="button" class="good" data-act="relief" data-key="${item.key}">RELIEF</button>
      </div>`;
    }).join('');
    const ups = UPGRADES.map((u) => {
      const lv = game.upgrades[u.key];
      const maxed = lv >= 5;
      const cost = maxed ? 'MAX' : `${UPGRADE_COST[lv]} CR`;
      return `<div class="up-row">
        <b>${u.name} ${lv}/5</b>
        <span>${u.blurb}</span>
        <span>${cost}</span>
        <button type="button" data-act="upgrade" data-key="${u.key}" ${maxed ? 'disabled' : ''}>INSTALL</button>
      </div>`;
    }).join('');
    const hullCost = Math.ceil(game.ship.hullMax - game.ship.hull) * 2;
    const shieldCost = Math.ceil(game.ship.shieldMax - game.ship.shield);
    const rearm = (game.missileMax() - game.missiles) * 42;
    const genesis = game.cargo.genesis || 0;
    const genesisBtn = !c.stabilized && genesis >= 1
      ? `<button type="button" class="genesis-install" data-act="genesis">INSTALL GENESIS CORE — PERMANENTLY RESTORE COLONY</button>`
      : c.stabilized
        ? `<p class="fine">GENESIS CORE ONLINE — DOME LOCKED AT 100%</p>`
        : `<p class="fine">GENESIS CRYSTALS IN HOLD: ${genesis}. Recover one to permanently restore this colony.</p>`;
    root.innerHTML = `
      <div class="term-head">
        <div>
          <p class="eyebrow">${c.role}</p>
          <h2>${c.name}</h2>
        </div>
        <div>${c.stabilized ? 'STABILIZED' : `VITAL ${Math.round(vital)}%`} · PAD LOCKED</div>
      </div>
      ${genesisBtn}
      <div class="term-grid">
        <section>
          <h3>LIFE SUPPORT</h3>
          ${statRow('O2', 'o2', c.o2)}
          ${statRow('POWER', 'power', c.power)}
          ${statRow('SUPPLIES', 'supplies', c.supplies)}
          <p class="fine">Relief converts your cargo into dome reserves and rescue score. Selling pays credits and does not restock the dome.</p>
        </section>
        <section>
          <h3>COMMODITY BOARD</h3>
          ${rows}
          <p class="ice-water"><b>ICE CRYSTALS</b> are rare exotic mission/power cores pulled from surface wrecks. <b>WATER</b> is bulk colony life-support — drums for drinking stores and hydroponics. They are different cargo.</p>
        </section>
      </div>
      <h3 style="margin-top:16px">SHIPYARD</h3>
      ${ups}
      <div class="term-foot" style="margin-top:16px">
        <div class="actions">
          <button type="button" data-act="repair-hull">PATCH HULL ${hullCost} CR</button>
          <button type="button" data-act="repair-shield">CHARGE SHIELD ${shieldCost} CR</button>
          <button type="button" data-act="rearm">REARM ${rearm} CR</button>
        </div>
        <div class="actions">
          <button type="button" data-act="close">STAY DOCKED</button>
          <button type="button" class="primary" data-act="launch">DISCONNECT &amp; LAUNCH</button>
        </div>
      </div>`;
  }

  liveTerminal(game) {
    const c = game.docked;
    if (!c) return;
    document.querySelectorAll('#terminal [data-live]').forEach((el) => {
      el.style.width = `${c[el.dataset.live]}%`;
    });
    document.querySelectorAll('#terminal [data-live-n]').forEach((el) => {
      el.textContent = String(Math.round(c[el.dataset.liveN]));
    });
  }
}

function statRow(label, key, value) {
  return `<div class="stat-line"><label>${label}</label><div class="bar"><i data-live="${key}" style="width:${value}%;background:${key === 'power' ? '#ffb03a' : key === 'supplies' ? '#7dffa8' : '#7ee7ff'}"></i></div><em data-live-n="${key}">${Math.round(value)}</em></div>`;
}

function THREE_deg(yaw) {
  const deg = Math.round((yaw * 180) / Math.PI);
  return ((deg % 360) + 360) % 360;
}

function bearingDeg(ship, x, z) {
  const dx = x - ship.group.position.x;
  const dz = z - ship.group.position.z;
  const yaw = Math.atan2(dx, -dz);
  return THREE_deg(yaw);
}

const _proj = new THREE.Vector3();
function project(enemy, camera, root) {
  _proj.set(enemy.x, enemy.y, enemy.z).project(camera);
  if (_proj.z > 1) return null;
  const w = root.clientWidth;
  const h = root.clientHeight;
  const x = (_proj.x * 0.5 + 0.5) * w;
  const y = (-_proj.y * 0.5 + 0.5) * h;
  if (x < 0 || y < 0 || x > w || y > h) return null;
  return { x, y };
}

function offscreenPoint(enemy, camera, root) {
  _proj.set(enemy.x, enemy.y, enemy.z).project(camera);
  const w = root.clientWidth;
  const h = root.clientHeight;
  let x = (_proj.x * 0.5 + 0.5) * w;
  let y = (-_proj.y * 0.5 + 0.5) * h;
  if (_proj.z > 1) {
    x = w - x;
    y = h - y;
  }
  const cx = w / 2;
  const cy = h / 2;
  const dx = x - cx;
  const dy = y - cy;
  const ang = Math.atan2(dy, dx);
  const margin = 36;
  const rx = (w / 2 - margin) / Math.max(0.001, Math.abs(Math.cos(ang)));
  const ry = (h / 2 - margin) / Math.max(0.001, Math.abs(Math.sin(ang)));
  const r = Math.min(rx, ry);
  return {
    x: cx + Math.cos(ang) * r,
    y: cy + Math.sin(ang) * r,
    rot: (ang * 180) / Math.PI + 90,
  };
}
