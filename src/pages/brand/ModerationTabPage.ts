import { Page, Locator } from '@playwright/test';
import { moderationTabLocators } from '../../locators/brand/moderationTab.locators';

/**
 * Таб "Модерація брендів" в Довіднику Брендів.
 * TODO: додати локатори та методи після розбору функціоналу.
 */
export class ModerationTabPage {
  readonly page: Page;

  readonly supplierDropdown: Locator;
  readonly moderationTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.supplierDropdown = page.getByLabel(moderationTabLocators.supplierLabel);
    this.moderationTable = page.locator(moderationTabLocators.moderationTable);
  }

  /** Перевіряє, що таблиця модерації видима */
  async expectTableVisible() {
    await this.moderationTable.waitFor({ state: 'visible', timeout: 10_000 });
  }
}
