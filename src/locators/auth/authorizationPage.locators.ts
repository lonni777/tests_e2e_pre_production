export const authorizationLocators = {
  /** Поле логіну (username/email) на формі PP після Microsoft SSO */
  emailInput: 'input[type="text"]',
  /** Поле паролю */
  passwordInput: 'input[type="password"]',
  /** Кнопка "Увійти" */
  submitButton: 'role=button[name="Увійти"]',
  /** Елемент, що показує успішну авторизацію — блок з логіном користувача (формат "login (ROLE)"), видно в усіх інтерфейсах */
  userAvatarOrProfile: 'text=/\\w+[\\.\\w]*\\s*\\([^)]+\\)/',
} as const;

