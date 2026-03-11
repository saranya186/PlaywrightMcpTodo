import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';


test.describe('Add Todo', () => {
  test('should add a new todo item', async ({ todoPage }) => {
    const todoText = testData.add;
    await todoPage.addTodo(todoText);
    const todos = await todoPage.getTodoList();
    expect(todos).toContain(todoText);
  });
});