import { test } from '@playwright/test';
import { AuthorizationPage } from '../../src/pages/auth/AuthorizationPage';
import { env } from '../../src/config/env';

test.describe('Авторизація', () => {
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

  test.skip('Заблокований користувач не може авторизуватися', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    // TODO: використати дані заблокованого користувача з env і перевірити коректне повідомлення про помилку.
  });

  test.skip('Невдала авторизація з невалідним email', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    // TODO: спробувати авторизуватися з невалідним email і валідним паролем, перевірити помилку.
  });

  test.skip('Невдала авторизація з невалідним паролем', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    // TODO: спробувати авторизуватися з валідним email та невалідним паролем, перевірити помилку.
  });

  test.skip('Невдала авторизація з порожніми полями', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    // TODO: надіслати порожню форму та перевірити валідаційні повідомлення.
  });

  test.skip('Сценарій відновлення паролю', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    // TODO: реалізувати сценарій відновлення паролю згідно з ручним тест-кейсом.
  });

  test.skip('Видалений користувач не може авторизуватися', async ({ page }) => {
    const authPage = new AuthorizationPage(page);

    await authPage.goto();
    // TODO: використати дані видаленого користувача з env і перевірити коректне повідомлення про помилку.
  });
});

