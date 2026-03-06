export const authorizationLocators = {
  /** Поле логіну (username/email) на формі PP після Microsoft SSO */
  emailInput: 'input[type="text"]',
  /** Поле паролю */
  passwordInput: 'input[type="password"]',
  /** Кнопка "Увійти" на формі логіну (nth(1) — на формі, не в хедері) */
  submitButton: 'text=Увійти',
  /** Елемент, що показує успішну авторизацію — блок з логіном користувача (формат "login (ROLE)"), видно в усіх інтерфейсах */
  userAvatarOrProfile: 'text=/\\w+[\\.\\w]*\\s*\\([^)]+\\)/',
  /** Повідомлення про помилку логіну ("Wrong username or password") */
  loginError: 'text=/Wrong username or password/i',
  /** Повідомлення "User not found" (неіснуючий користувач) */
  loginErrorUserNotFound: 'text=/User not found/i',
  /** Повідомлення при порожніх полях (фактичний текст у PP: "Поле не повинно бути пустим.") */
  loginErrorEmptyFields: 'text=/Поле не повинно бути пустим/i',
  /** Кнопка для відкриття меню — div з логіном у форматі "login (ROLE)", nth(3) з запису */
  userMenuTrigger: 'div', // використовується з filter + nth у page object
  /** Пункт "Вийти" у меню (nth(2) з запису рекордера) */
  logoutOption: 'text=Вийти',
} as const;

