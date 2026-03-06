import { Page, Locator } from '@playwright/test';
import { brandsTabLocators } from '../../locators/brand/brandsTab.locators';

/**
 * Таб "Бренди" в Довіднику Брендів.
 * Фільтри, пошук, таблиця брендів.
 */
export class BrandsTabPage {
  readonly page: Page;

  readonly brandNameInput: Locator;
  readonly statusDropdown: Locator;
  readonly moderationDropdown: Locator;
  readonly creationDateInput: Locator;
  readonly supplierDropdown: Locator;
  readonly searchButton: Locator;
  readonly clearButton: Locator;
  readonly brandsTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.brandNameInput = page.getByLabel(brandsTabLocators.brandNameLabel);
    this.statusDropdown = page.getByLabel(brandsTabLocators.statusLabel);
    this.moderationDropdown = page.getByLabel(brandsTabLocators.moderationLabel);
    this.creationDateInput = page.getByLabel(brandsTabLocators.creationDateLabel);
    this.supplierDropdown = page.getByLabel(brandsTabLocators.supplierLabel);
    this.searchButton = page.getByRole('button', { name: brandsTabLocators.searchButton });
    this.clearButton = page.getByRole('button', { name: brandsTabLocators.clearButton });
    this.brandsTable = page.locator(brandsTabLocators.brandsTable);
  }

  /** Перевіряє, що таблиця брендів видима */
  async expectTableVisible() {
    await this.brandsTable.waitFor({ state: 'visible', timeout: 10_000 });
  }

  /** Ввести назву бренду в фільтр і натиснути Шукати */
  async searchByBrandName(name: string) {
    await this.brandNameInput.fill(name);
    await this.searchButton.click();
  }

  /** Очистити фільтри */
  async clearFilters() {
    await this.clearButton.click();
  }
}
