import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Clear Completed Todos', () => {
  test('should clear all completed todos', async ({ todoPage }) => {
    const completedText = testData.clearCompleted;
    await todoPage.addTodo(completedText);
    await todoPage.markTodoCompleted(completedText);
    await todoPage.clearCompleted();
    const todos = await todoPage.getTodoList();
    expect(todos).not.toContain(completedText);
  });
});
