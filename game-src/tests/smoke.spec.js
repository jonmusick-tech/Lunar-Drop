import { test, expect } from '@playwright/test';

async function boot(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.addInitScript(() => {
    localStorage.setItem('lunar-drop-2088-howto', '1');
  });
  await page.goto('/');
  await page.waitForFunction(() => window.__LUNAR__ && window.__LUNAR__.ready, null, { timeout: 60000 });
  return errors;
}

async function launch(page) {
  await page.getByRole('button', { name: 'LAUNCH DROP' }).click();
  await page.waitForFunction(() => window.__LUNAR__.state().mode === 'fly');
  const howto = page.locator('#howto');
  if (await howto.isVisible()) {
    await page.locator('#btn-howto-go').click();
  }
}

test.describe('desktop smoke', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test('starts, moves, fires, and stays clean', async ({ page }) => {
    const errors = await boot(page);
    await expect(page.getByRole('button', { name: 'LAUNCH DROP' })).toBeVisible();
    await launch(page);
    const before = await page.evaluate(() => window.__LUNAR__.state());
    await page.keyboard.down('KeyW');
    await expect.poll(async () => {
      const now = await page.evaluate(() => window.__LUNAR__.state());
      return Math.hypot(now.pos[0] - before.pos[0], now.pos[2] - before.pos[2]);
    }, { timeout: 8000 }).toBeGreaterThan(0.25);
    const moving = await page.evaluate(() => window.__LUNAR__.state());
    await page.keyboard.up('KeyW');
    expect(moving.speed).toBeGreaterThan(1);

    await page.keyboard.press('Digit2');
    await expect.poll(async () => (await page.evaluate(() => window.__LUNAR__.state())).weapon).toBe(2);
    await page.keyboard.down('KeyF');
    await page.waitForTimeout(250);
    await page.keyboard.up('KeyF');

    await page.keyboard.press('KeyP');
    await expect(page.locator('#pause-screen')).toBeVisible();
    await page.locator('#btn-resume').click();
    await expect(page.locator('#pause-screen')).toBeHidden();

    const after = await page.evaluate(() => window.__LUNAR__.state());
    expect(after.glErrors).toEqual([]);
    expect(errors, errors.join('\n')).toEqual([]);
  });
});

test.describe('phone smoke', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  });

  test('starts, moves with the stick, fires, and stays clean', async ({ page }) => {
    const errors = await boot(page);
    await launch(page);
    await expect(page.locator('#stick-left')).toBeVisible();
    await expect(page.locator('[data-touch="fire"]')).toBeVisible();

    const before = await page.evaluate(() => window.__LUNAR__.state());
    const zone = await page.locator('#stick-zone').boundingBox();
    expect(zone).toBeTruthy();
    const cx = zone.x + zone.width * 0.45;
    const cy = zone.y + zone.height * 0.55;
    await page.touchscreen.tap(cx, cy);
    await page.evaluate(async ({ cx, cy }) => {
      const zoneEl = document.getElementById('stick-zone');
      const fire = (type, x, y) => {
        const t = new Touch({ identifier: 7, target: zoneEl, clientX: x, clientY: y, pageX: x, pageY: y });
        const opts = { bubbles: true, cancelable: true, touches: type === 'touchend' ? [] : [t], changedTouches: [t], targetTouches: type === 'touchend' ? [] : [t] };
        zoneEl.dispatchEvent(new TouchEvent(type, opts));
        window.dispatchEvent(new TouchEvent(type, opts));
      };
      fire('touchstart', cx, cy);
      fire('touchmove', cx, cy - 56);
      await new Promise((r) => setTimeout(r, 800));
      fire('touchend', cx, cy - 56);
    }, { cx, cy });
    const moving = await page.evaluate(() => window.__LUNAR__.state());
    expect(Math.hypot(moving.pos[0] - before.pos[0], moving.pos[2] - before.pos[2]) + moving.speed).toBeGreaterThan(0.3);

    const fireBtn = page.locator('[data-touch="fire"]');
    await fireBtn.dispatchEvent('pointerdown');
    await page.waitForTimeout(220);
    await fireBtn.dispatchEvent('pointerup');

    await page.locator('#btn-pause').click();
    await expect(page.locator('#pause-screen')).toBeVisible();
    await page.locator('#btn-resume').click();

    const selected = await page.evaluate(() => {
      const sel = window.getSelection();
      sel.removeAllRanges();
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('hud'));
      sel.addRange(range);
      return sel.toString();
    });
    expect(selected).toBe('');

    const after = await page.evaluate(() => window.__LUNAR__.state());
    expect(after.touchUi).toBe(true);
    expect(after.glErrors).toEqual([]);
    expect(errors, errors.join('\n')).toEqual([]);
  });
});
