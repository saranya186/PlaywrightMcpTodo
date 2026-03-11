import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Filter Active Todos', () => {
  test('should filter and show only active todos', async ({ todoPage }) => {
    const activeText = testData.filterActive;
    const completedText = testData.filterCompleted;
    await todoPage.addTodo(activeText);
    await todoPage.addTodo(completedText);
    await todoPage.markTodoCompleted(completedText);
    await todoPage.filterTodos('Active');
    const todos = await todoPage.getTodoList();
    expect(todos).toContain(activeText);
    expect(todos).not.toContain(completedText);
  });
});
