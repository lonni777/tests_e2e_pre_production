/** Локатори для табу "Бренди" (фільтри, таблиця, статуси) */
export const brandsTabLocators = {
  /** Поле "Назва Бренда" */
  brandNameInput: 'input[placeholder*="Назва"], input[name*="brandName"], label:has-text("Назва Бренда") + input',
  /** Селект "Статус" (Усі, Схвалено, Змаплено, Новий тощо) */
  statusSelect: 'label:has-text("Статус") + select, select[name*="status"]',
  /** Селект "Модерація" (Всі статуси тощо) */
  moderationSelect: 'label:has-text("Модерація") + select, select[name*="moderation"]',
  /** Поле "Дата створення" */
  creationDateInput: 'input[placeholder*="дд.мм"], input[name*="creationDate"]',
  /** Селект "Постачальник" */
  supplierSelect: 'label:has-text("Постачальник") + select, select[name*="supplier"]',
  /** Кнопка "Шукати" */
  searchButton: 'text=Шукати',
  /** Кнопка "Очистити" */
  clearButton: 'text=Очистити',
  /** Таблиця з брендами */
  brandsTable: 'table',
  /** Заголовки колонок: ID, Назва, Постачальник, Товари, Топ бренд, Стоп ліст, Статус, Мапінг, тощо */
  tableHeaders: 'table th',
} as const;
