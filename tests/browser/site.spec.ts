import { expect, test } from '@playwright/test';

test('prerendered detail page has route metadata and calculator', async ({ page, request }) => {
  const response = await request.get('/CuaHangHoangNhan/san-pham/lux-1/');
  const html = await response.text();
  expect(html).toContain('CALACATTA GOLD | Gạch men Hoàng Nhân');
  expect(html).toContain('Tính nhanh diện tích');
  expect(await (await request.get('/CuaHangHoangNhan/sitemap.xml')).text()).toContain('/san-pham/lux-1/');
  await page.goto('/CuaHangHoangNhan/san-pham/lux-1/');
  await expect(page).toHaveTitle('CALACATTA GOLD | Gạch men Hoàng Nhân');
  await page.getByLabel('M² / THÙNG TRÊN BAO BÌ').fill('1.44');
  await page.locator('#floor-area').fill('10');
  await expect(page.locator('.area-result strong')).toContainText('8');
});

test('mobile menu opens below the header after scrolling', async ({ page }) => {
  await page.goto('/CuaHangHoangNhan/');
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.getByRole('button', { name: 'Mở menu' }).click();
  const header = page.locator('.site-header');
  const menu = page.getByRole('navigation', { name: 'Điều hướng chính' });
  await expect(menu).toBeVisible();
  const headerBox = await header.boundingBox();
  const menuBox = await menu.boundingBox();
  expect(headerBox && menuBox).toBeTruthy();
  expect(Math.abs(menuBox!.y - (headerBox!.y + headerBox!.height))).toBeLessThan(2);
  expect(menuBox!.height).toBeLessThan(page.viewportSize()!.height * 0.8);
});

test('product category uses a themed dropdown and navigation has no mega panel', async ({ page }) => {
  await page.goto('/CuaHangHoangNhan/san-pham/');
  await page.locator('.filter-toggle').click();
  const category = page.getByRole('button', { name: 'Loại gạch' });
  await category.click();
  await expect(page.getByRole('listbox', { name: 'Loại gạch' })).toBeVisible();
  await page.getByRole('option', { name: 'Gạch lát nền' }).click();
  await expect(category).toContainText('Gạch lát nền');
  await expect(page.locator('.result-summary')).toContainText('Gạch lát nền');
  await expect(page.locator('.site-header .mega')).toHaveCount(0);
});
