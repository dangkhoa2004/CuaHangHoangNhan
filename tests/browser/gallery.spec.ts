import { expect, test } from '@playwright/test';

test('product photo opens a larger dialog and closes with Escape', async ({ page }) => {
  await page.goto('/CuaHangHoangNhan/san-pham/lux-1/');
  await page.getByRole('button', { name: 'Xem ảnh lớn của CALACATTA GOLD' }).click();
  const dialog = page.getByRole('dialog', { name: 'Ảnh sản phẩm CALACATTA GOLD' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveAttribute('src', /w=1800/);
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await dialog.locator('img').evaluate((image) => (image as HTMLImageElement).decode());
  const imageFits = () => dialog.locator('img').evaluate((image) => {
    const imageRect = image.getBoundingClientRect();
    const viewerRect = image.parentElement!.getBoundingClientRect();
    const photo = image as HTMLImageElement;
    return getComputedStyle(image).objectFit === 'contain'
      && imageRect.top >= viewerRect.top
      && imageRect.bottom <= viewerRect.bottom
      && imageRect.left >= viewerRect.left
      && imageRect.right <= viewerRect.right
      && Math.abs(imageRect.width / imageRect.height - photo.naturalWidth / photo.naturalHeight) < 0.01;
  });
  expect(await imageFits()).toBe(true);
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await imageFits()).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});
