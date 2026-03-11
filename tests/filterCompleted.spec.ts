import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Filter Completed Todos', () => {
  test('should filter and show only completed todos', async ({ todoPage }) => {
    const activeText = testData.filterActive;
    const completedText = testData.filterCompleted;
    await todoPage.addTodo(activeText);
    await todoPage.addTodo(completedText);
    await todoPage.markTodoCompleted(completedText);
    await todoPage.filterTodos('Completed');
    const todos = await todoPage.getTodoList();
    expect(todos).not.toContain(activeText);
    expect(todos).toContain(completedText);
  });
});
