import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Toggle All Todos', () => {
  test('should toggle all todos as complete and then active', async ({ todoPage }) => {
    await todoPage.addTodo(testData.toggleAll[0]);
    await todoPage.addTodo(testData.toggleAll[1]);

    await todoPage.toggleAll();
    const completedCount = await todoPage.getCompletedCount();
    expect(completedCount).toBe(2);

    // Toggle back to active
    await todoPage.toggleAll();
    const activeCount = await todoPage.getCompletedCount();
    expect(activeCount).toBe(0);
  });
});
