import { expect, test } from '@playwright/test';

test('select, persist, compare and remove products', async ({ page }) => {
  await page.goto('/CuaHangHoangNhan/san-pham/');
  const cards = page.locator('.catalog-results .product-card');
  await cards.nth(0).getByRole('button', { name: 'THÊM VÀO SO SÁNH' }).click();
  await cards.nth(1).getByRole('button', { name: 'THÊM VÀO SO SÁNH' }).click();
  await expect(page.locator('.compare-tray')).toContainText('2/4');

  await page.reload();
  await expect(page.locator('.compare-tray')).toContainText('2/4');
  await page.getByRole('link', { name: 'XEM SO SÁNH' }).click();
  await expect(page).toHaveURL(/\/so-sanh\/?$/);
  await expect(page.locator('.compare-table thead th')).toHaveCount(3);
  await expect(page.locator('.compare-table tbody tr')).toHaveCount(8);
  const tableOverflowsItsFrame = await page.locator('.compare-table-scroll').evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(tableOverflowsItsFrame).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByLabel('Chỉ xem điểm khác').check();
  await expect(page.locator('.compare-table tbody tr').first()).toContainText('Mã sản phẩm');
  await page.locator('.compare-column-head button').first().click();
  await expect(page.locator('.compare-table thead th')).toHaveCount(2);
});
