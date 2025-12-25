// playwrightの動作確認用

import { test, expect, Page } from '@playwright/test';

test('about:blank にアクセスしてURLを検証する', async ({ page }: { page: Page }): Promise<void> => {
  // ネットワーク不要な空ページを開く
  await page.goto('about:blank');

  // URL が 'about:blank' であることを確認
  const currentUrl: string = page.url();
  expect(currentUrl).toBe('about:blank');
});

test('簡単なスクリプト評価で Playwright の JS 実行を確認する', async ({ page }: { page: Page }): Promise<void> => {
  // ページ上で 2 + 2 を評価
  const result: number = await page.evaluate(() => 2 + 2);
  expect(result).toBe(4);
});
