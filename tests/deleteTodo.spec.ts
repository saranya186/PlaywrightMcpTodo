import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Delete Todo', () => {
  test('should delete an existing todo item', async ({ todoPage }) => {
    const todoText = testData.delete;
    await todoPage.addTodo(todoText);
    await todoPage.deleteTodo(todoText);
    const todos = await todoPage.getTodoList();
    expect(todos).not.toContain(todoText);
  });
});