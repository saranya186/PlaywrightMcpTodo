import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Mark Todo Complete', () => {
  test('should mark a todo item as complete', async ({ todoPage }) => {
    const todoText = testData.complete;
    await todoPage.addTodo(todoText);
    await todoPage.markTodoCompleted(todoText);
    const todos = await todoPage.getTodoList();
    expect(todos).toContain(todoText);
    const completed = await todoPage.getCompletedCount(todoText);
    expect(completed).toBeGreaterThan(0);
  });
});
