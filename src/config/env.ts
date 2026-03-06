import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseUrl: process.env.PRE_PROD_BASE_URL ?? 'https://ppstg.kasta.ua/',
  validUserEmail: process.env.PRE_PROD_VALID_USER_EMAIL ?? '',
  validUserPassword: process.env.PRE_PROD_VALID_USER_PASSWORD ?? '',
  /** Заблокований користувач (D.Davydiuk / Qwerty123) — очікується помилка "wrong username or password" */
  blockedUserLogin: process.env.PRE_PROD_BLOCKED_USER_LOGIN ?? 'D.Davydiuk',
  blockedUserPassword: process.env.PRE_PROD_BLOCKED_USER_PASSWORD ?? 'Qwerty123',
  /** Неіснуючий користувач для тесту "Авторизація з невірним логіном" — пароль валідний (a.sumcheva), очікується "User not found" */
  invalidUserLogin: process.env.PRE_PROD_INVALID_USER_LOGIN ?? 'Z.Nonexistent',
  existingUserPassword: process.env.PRE_PROD_EXISTING_USER_PASSWORD ?? 'Qwerty123',
  /** Валідний логін + невалідний пароль (i.karpenko / Qwerty345) — очікується "wrong username or password" */
  validUserLogin: process.env.PRE_PROD_VALID_USER_LOGIN ?? 'i.karpenko',
  invalidPassword: process.env.PRE_PROD_INVALID_PASSWORD ?? 'Qwerty345',
  /** Видалений користувач (T.Spys / Qwerty123) — очікується "User not found" */
  deletedUserLogin: process.env.PRE_PROD_DELETED_USER_LOGIN ?? 'T.Spys',
  deletedUserPassword: process.env.PRE_PROD_DELETED_USER_PASSWORD ?? 'Qwerty123',
};

