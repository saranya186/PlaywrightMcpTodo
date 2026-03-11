import { BasePage } from './BasePage';
import { Page } from '@playwright/test';
import { locators } from './locators';
import { ElementHelper } from '../utils/ElementHelper';

export class TodoPage extends BasePage {
  private helper: ElementHelper;

  constructor(page: Page) {
    super(page);
    this.helper = new ElementHelper(page);
  }

  async addTodo(todoText: string): Promise<void> {
    await this.helper.enterText(locators.newTodoInput, todoText);
    await this.helper.press(locators.newTodoInput, 'Enter');
  }

  async getTodoElement(todoText: string) {
    return this.page.locator(locators.todoItem(todoText));
  }

  async markTodoCompleted(todoText: string): Promise<void> {
    const todoItem = await this.getTodoElement(todoText);
    await this.helper.check(todoItem.locator(locators.todoCheckbox));
  }

  async editTodo(todoText: string, newText: string): Promise<void> {
    const todoItem = await this.getTodoElement(todoText);
    await this.helper.doubleClick(todoItem);
    const editInput = todoItem.locator(locators.editInput);
    await this.helper.enterText(editInput, newText);
    await this.helper.press(editInput, 'Enter');
  }

  async filterTodos(filter: 'All' | 'Active' | 'Completed'): Promise<void> {
    await this.helper.click(locators.filter(filter));
  }

  async clearCompleted(): Promise<void> {
    await this.helper.click(locators.clearCompletedButton);
  }

  async deleteTodo(todoText: string): Promise<void> {
    const todoSelector = locators.deleteTodoButton(todoText);
    const itemSelector = locators.itemToBeDeleted(todoText);
    await this.helper.hover(itemSelector);
    await this.helper.click(todoSelector);
  }

  async getTodoList(): Promise<string[]> {
    return this.page.$$eval(locators.todoListItems, elements => elements.map(el => el.textContent || ''));
  }

  
    async getCompletedCount(): Promise<number> {
        return this.page.locator('.todo-list li.completed').count();
}

  async toggleAll(): Promise<void> {
  await this.helper.click(locators.toggleAll);
}
}