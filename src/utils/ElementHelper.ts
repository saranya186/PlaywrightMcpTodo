import { Page, Locator } from '@playwright/test';

export class ElementHelper {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async enterText(selector: string | Locator, text: string): Promise<void> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.fill(text);
  }

  async click(selector: string | Locator): Promise<void> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.click();
  }

  async doubleClick(selector: string | Locator): Promise<void> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.dblclick();
  }

  async press(selector: string | Locator, key: string): Promise<void> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.press(key);
  }

  async check(selector: string | Locator): Promise<void> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.check();
  }

  async hover(selector: string | Locator): Promise<void> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.hover();
  }
}
