import { test } from '@playwright/test';
import { AuthorizationPage } from '../../src/pages/auth/AuthorizationPage';
import { BrandsTabPage } from '../../src/pages/brand/BrandsTabPage';
import { env } from '../../src/config/env';

test.describe('Brand › Бренди', () => {
  test.beforeEach(async ({ page }) => {
    const authPage = new AuthorizationPage(page);
    await authPage.goto();
    if (!(await authPage.isLoggedIn())) {
      await authPage.login(env.validUserEmail, env.validUserPassword);
    }
    const brandsPage = new BrandsTabPage(page);
    await brandsPage.gotoBrandsTab();
  });

  test.describe('Фільтри', () => {
    test.skip('Назва бренда — пошук', async () => {
      // TODO: ввести назву, натиснути Шукати, перевірити результат
    });
    test.skip('Статус — фільтр', async () => {
      // TODO: вибрати статус, перевірити таблицю
    });
    test.skip('Модерація — фільтр', async () => {
      // TODO: вибрати статус модерації, перевірити таблицю
    });
    test.skip('Дата створення — фільтр', async () => {
      // TODO: ввести дату, перевірити результат
    });
    test.skip('Постачальник — фільтр', async () => {
      // TODO: вибрати постачальника, перевірити результат
    });
    test.skip('Очистити — скидання фільтрів', async () => {
      // TODO: застосувати фільтри, натиснути Очистити, перевірити
    });
  });

  test.describe('Таблиця', () => {
    test.skip('Таблиця завантажується з колонками', async () => {
      // TODO: перевірити наявність колонок (ID, Назва, Постачальник, Товари, Топ бренд, Стоп ліст, Статус, Мапінг, дати, Користувач)
    });
    test.skip('Дані відображаються коректно', async () => {
      // TODO: перевірити формат даних у рядках
    });
  });

  test.describe('Статуси', () => {
    test.skip('Бренд зі статусом Схвалено', async () => {
      // TODO: фільтр по Схвалено, перевірити іконку/текст
    });
    test.skip('Бренд зі статусом Змаплено', async () => {
      // TODO: фільтр по Змаплено, перевірити
    });
    test.skip('Бренд зі статусом Новий', async () => {
      // TODO: фільтр по Новий, перевірити
    });
  });

  test.describe('Топ бренд / Стоп ліст', () => {
    test.skip('Топ бренд — Так', async () => {
      // TODO: знайти бренд з Топ бренд = Так, перевірити
    });
    test.skip('Стоп ліст — Hi', async () => {
      // TODO: перевірити відображення стоп-листу
    });
  });
});
