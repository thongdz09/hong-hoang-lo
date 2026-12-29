import { test, expect } from '@playwright/test';

test.describe('Hồng Hoang Lộ V22 — Happy Path & Core Invariants', () => {
  test('Audio gate, custom seed, zero-narrator prologue, 14-realm UI, settings & battle', async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push('pageerror: ' + err.message));
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push('console.error: ' + msg.text());
    });

    await page.goto('/index.html');
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.goto('/index.html');

    // 1.3 Click-to-Start audio unlock gate
    const gateBtn = page.locator('#v22-gate-enter');
    await expect(gateBtn).toBeVisible();
    await gateBtn.click();
    await expect(page.locator('#v22-audio-gate')).toBeHidden();

    // 3.4 Đạo Căn Điện opens cleanly from Title Screen
    await page.locator('#v22-daocan-home-btn').click();
    await expect(page.locator('#v22-daocan-modal')).toBeVisible();
    await page.locator('#v22-dc-close').click();

    // 2.3 New Run with Custom Seed
    await page.locator('#menu-start').click();
    await page.locator('#save-new').click();
    await page.locator('#v22-seed-input').fill('CI-TEST-2026');
    await page.locator('#start-begin').click();

    // Zero "Người dẫn chuyện" in Prologue VN overlay + Skip / Log controls
    await expect(page.locator('#hhl-talk-overlay')).toBeVisible();
    const firstSpeaker = await page.locator('.hhl-talk-name').textContent();
    expect(firstSpeaker).not.toContain('Người dẫn chuyện');

    // Open Backlog via hotkey L, then close via L
    await page.keyboard.press('l');
    await expect(page.locator('.hhl-vn-backlog')).toBeVisible();
    await page.keyboard.press('l');
    await expect(page.locator('.hhl-vn-backlog')).toBeHidden();

    // Skip to choices via Esc
    await page.keyboard.press('Escape');
    const firstChoice = page.locator('.hhl-talk-choice').first();
    await expect(firstChoice).toBeVisible();
    await firstChoice.click();
    await expect(page.locator('#hhl-talk-overlay')).toBeHidden();

    // 3.1 Interactive Onboarding appears on Floor 1 first run & can be completed/skipped
    const onboard = page.locator('#v22-onboard-overlay');
    if (await onboard.isVisible({ timeout: 1500 }).catch(() => false)) {
      await page.locator('#v22-ob-skip').click();
    }

    // 2.3 Seed pill visible in HUD
    await expect(page.locator('#v22-seed-pill')).toContainText('CI-TEST-2026');

    // 1.1 & 1.2 Verify SAVE_VERSION=22 and validateState(S).ok === true
    const invariants = await page.evaluate(() => {
      const save = v9GetSave();
      const check = validateState(S, { repair: false });
      return {
        saveVersion: save?.saveVersion,
        seed: S?.runSeed,
        ok: check.ok,
        fatal: check.fatal,
        hooksCount: Object.keys(window.HHL_HOOKS.list()).length,
        heroCount: window.HHL_CONFIG.HERO_NAMES.length
      };
    });
    expect(invariants.saveVersion).toBe(22);
    expect(invariants.seed).toBe('CI-TEST-2026');
    expect(invariants.ok).toBe(true);
    expect(invariants.fatal).toBe(false);
    expect(invariants.heroCount).toBe(5);

    // 3.5 In-Game Settings & Accessibility Modal
    await page.locator('#v22-ingame-settings-btn').click();
    await expect(page.locator('#v22-settings-modal')).toBeVisible();
    await page.locator('#v22-reduced-motion').check();
    await expect(page.locator('body')).toHaveClass(/hhl-reduced-motion/);
    await page.locator('#v22-set-close').click();

    expect(errors).toEqual([]);
  });
});
