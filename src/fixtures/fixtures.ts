import { test as base } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

export const test = base.extend<{
  todoPage: TodoPage;
}>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.navigateTo('');
    await use(todoPage);
    // Teardown: clear all todos after each test
    await page.evaluate(() => {
      localStorage.clear();
    });
  },
});

export { expect } from '@playwright/test';
