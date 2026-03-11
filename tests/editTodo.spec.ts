import { test, expect } from '../src/fixtures/fixtures';
import { testData } from '../src/utils/testDataGenerator';

test.describe('Edit Todo', () => {
  test('should edit an existing todo item', async ({ todoPage }) => {
    const todoText = testData.edit;
    const newText = testData.edit + ' updated';
    await todoPage.addTodo(todoText);
    await todoPage.editTodo(todoText, newText);
    const todos = await todoPage.getTodoList();
    expect(todos).toContain(newText);
    expect(todos).not.toContain(todoText);
  });
});
