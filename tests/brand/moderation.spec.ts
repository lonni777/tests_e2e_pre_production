import { test } from '@playwright/test';
import { AuthorizationPage } from '../../src/pages/auth/AuthorizationPage';
import { ModerationTabPage } from '../../src/pages/brand/ModerationTabPage';
import { env } from '../../src/config/env';

test.describe('Brand › Модерація брендів', () => {
  test.beforeEach(async ({ page }) => {
    const authPage = new AuthorizationPage(page);
    await authPage.goto();
    if (!(await authPage.isLoggedIn())) {
      await authPage.login(env.validUserEmail, env.validUserPassword);
    }
    const moderationPage = new ModerationTabPage(page);
    await moderationPage.gotoModerationTab();
  });

  test.describe('Загальне', () => {
    test.skip('Таб Модерація брендів відкривається', async () => {
      // TODO: перевірити, що контент табу видимий
    });
  });

  // TODO: додати сьюти після розбору функціоналу модерації
});
