import { test } from '@playwright/test';
import { AuthorizationPage } from '../../src/pages/auth/AuthorizationPage';
import { env } from '../../src/config/env';

test.describe('Авторизація', () => {
  test.setTimeout(120_000); // goto може тривати до 90 с

  test('Авторизація з валідними email і паролем', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    if (!(await authPage.isLoggedIn())) {
      await authPage.login(env.validUserEmail, env.validUserPassword);
    }
    await authPage.expectLoggedIn();
  });

  // Наступні тести відповідають ручним тест-кейсам із Zephyr.
  // Поки що це скелети, які будемо поступово реалізовувати.

  test('Заблокований користувач не може авторизуватися', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    if (await authPage.isLoggedIn()) {
      await authPage.logout();
    }
    await authPage.login(env.blockedUserLogin, env.blockedUserPassword);
    await authPage.expectLoginError();
  });

  test('Невдала авторизація з невалідним логіном', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    if (await authPage.isLoggedIn()) {
      await authPage.logout();
    }
    await authPage.login(env.invalidUserLogin, env.existingUserPassword);
    await authPage.expectUserNotFoundError();
  });

  test('Невдала авторизація з невалідним паролем', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    if (await authPage.isLoggedIn()) {
      await authPage.logout();
    }
    await authPage.login(env.validUserLogin, env.invalidPassword);
    await authPage.expectLoginError();
  });

  test('Невдала авторизація з порожніми полями', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    if (await authPage.isLoggedIn()) {
      await authPage.logout();
    }
    await authPage.submitEmptyForm();
    await authPage.expectEmptyFieldsError();
  });

  test.skip('Сценарій відновлення паролю', async ({ page }) => {
    // Не автоматизуємо: потрібен доступ до БД для зміни даних і відтворення сценарію.
    const authPage = new AuthorizationPage(page);
    await authPage.goto();
  });

  test('Видалений користувач не може авторизуватися', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    if (await authPage.isLoggedIn()) {
      await authPage.logout();
    }
    await authPage.login(env.deletedUserLogin, env.deletedUserPassword);
    await authPage.expectUserNotFoundError();
  });
});

