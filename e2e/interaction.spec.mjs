import { test, expect } from '@playwright/test';

let errors;
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
});
test.afterEach(() => expect(errors).toEqual([]));

const open = async (page, slug) => {
  await page.goto(`/components/${slug}/`);
  const preview = page.locator('main .preview').first();
  await expect(preview.locator('> *').first()).toBeAttached();
  return preview;
};

test('select: pick with mouse and keyboard', async ({ page }) => {
  const p = await open(page, 'select');
  await p.getByRole('option', { name: /Jia Song/ }).click();
  await expect(p.getByText('Jia Song')).toBeVisible();
  await p.getByRole('combobox').first().press('ArrowDown');
  await expect(p.getByRole('listbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(p.getByRole('listbox')).toHaveCount(0);
});

test('switch and checkbox toggle', async ({ page }) => {
  let p = await open(page, 'switch');
  const sw = p.getByRole('switch', { name: 'Bluetooth' });
  await sw.click();
  await expect(sw).toBeChecked();
  p = await open(page, 'checkbox');
  const box = p.getByRole('checkbox', { name: 'Sync photos' });
  await p.getByText('Sync photos').click();
  await expect(box).not.toBeChecked();
});

test('radio group moves selection', async ({ page }) => {
  const p = await open(page, 'radio-group');
  await p.getByText('Large').click();
  await expect(p.getByRole('radio', { name: 'Large' })).toBeChecked();
});

test('tabs select', async ({ page }) => {
  const p = await open(page, 'tabs');
  const tab = p.getByRole('tab', { name: 'Activity' });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
});

test('accordion expands', async ({ page }) => {
  const p = await open(page, 'accordion');
  await p.getByRole('button', { name: 'How do refunds work?' }).click();
  await expect(p.getByText('Contact support within 14 days.')).toBeVisible();
});

test('stepper counts and respects the minimum', async ({ page }) => {
  const p = await open(page, 'stepper');
  const minus = p.getByRole('button', { name: /decrease/i }).first();
  await minus.click();
  await minus.click();
  await expect(minus).toBeDisabled();
});

test('menu closes on Escape and reopens', async ({ page }) => {
  const p = await open(page, 'menu');
  await expect(p.getByRole('menu')).toBeVisible();
  await p.getByRole('menuitem').first().press('Escape');
  await expect(p.getByRole('menu')).toHaveCount(0);
  await p.getByRole('button', { name: 'More actions' }).click();
  await expect(p.getByRole('menu')).toBeVisible();
});

test('toast appears', async ({ page }) => {
  const p = await open(page, 'toaster');
  await p.getByRole('button', { name: 'Show toast' }).click();
  await expect(page.locator('.fd-toast-title', { hasText: 'Saved to library' }).first()).toBeVisible();
});

test('form shows errors on empty submit', async ({ page }) => {
  const p = await open(page, 'form');
  await p.locator('button[type="submit"]').click();
  await expect(p.getByText('Enter your last name.')).toBeVisible();
  await expect(p.getByText('Enter your email.')).toBeVisible();
});

test('site search finds a component', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /search/i }).first().click();
  await page.keyboard.type('date');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/date|calendar/);
});

test('theme choice persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: /theme|dark|light/i }).first().click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('theme builder updates the CSS and preview', async ({ page }) => {
  await page.goto('/themes/');
  await page.getByRole('button', { name: 'Grape' }).click();
  await expect(page.locator('pre').filter({ hasText: '--accent: #7A4DFF;' })).toBeVisible();
  await expect(page.locator('.themed')).toHaveAttribute('style', /--accent: ?#7A4DFF/);
});

test('right-to-left: translated, mirrored, arrow keys reversed', async ({ page }) => {
  await page.goto('/docs/i18n/');
  const demo = page.locator('.rtl-demo');
  await expect(demo.getByRole('button', { name: 'الشهر التالي' })).toBeVisible();
  const tabs = demo.getByRole('tab');
  const [first, second] = await Promise.all([tabs.nth(0).boundingBox(), tabs.nth(1).boundingBox()]);
  expect(first.x).toBeGreaterThan(second.x);
  await tabs.nth(0).press('ArrowLeft');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  const slider = demo.getByRole('slider');
  await slider.press('ArrowLeft');
  await expect(slider).toHaveAttribute('aria-valuenow', '31');
  // 30% is measured from the right edge
  const [thumb, track] = await Promise.all([slider.boundingBox(), demo.locator('.fd-slider-track').boundingBox()]);
  expect(thumb.x + thumb.width / 2).toBeGreaterThan(track.x + track.width / 2);
});

test('calendar opens on the month of its default value', async ({ page }) => {
  await page.goto('/docs/i18n/');
  await page.getByText('English', { exact: true }).click();
  await expect(page.locator('.rtl-demo .fd-cal-title')).toHaveText('January 2026');
});
