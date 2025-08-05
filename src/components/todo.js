import { store } from '../store.js';
import { Framework } from '../framework.js';
import { initializeEventHandlers } from './eventHandlers.js';
import { renderFooter } from './todoFooter.js';

export function todoComponent(framework, root) {
  const todos = store.getState().todos;
  const currentFilter = store.getState().filter;

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') {
      return !todo.completed;
    } else if (currentFilter === 'completed') {
      return todo.completed;
    }
    return true;
  });

  const inputElement = framework.createElement('input', {
    type: 'text',
    placeholder: 'Add a task',
    id: 'new-task'
  });

  const todoElements = filteredTodos.map(todo => {
    const uniqueId = todo.text.replace(/\s+/g, '-').toLowerCase();
    const checkbox = framework.createElement('input', {
      type: 'checkbox',
      ...(todo.completed && { checked: true }),
      'data-todo-id': uniqueId
    });

    const taskText = framework.createElement('span', {
      class: todo.completed ? 'completed' : '',
      'data-todo-id': uniqueId
    }, [todo.text]);

    return framework.createElement('li', {}, [checkbox, taskText]);
  });

  const todoList = framework.createElement('ul', {}, todoElements);
  const footer = renderFooter(framework, currentFilter);

  const appStructure = framework.createElement('div', {}, [inputElement, todoList, footer]);
  framework.updateDOM(appStructure, root);

  // Moved the event listener registration outside of re-rendering
  initializeEventHandlers();
}

export function rerenderTodoComponent() {
  const root = document.getElementById('app');
  const framework = new Framework();
  todoComponent(framework, root);
}

// Initial render
const root = document.getElementById('app');
const framework = new Framework();
todoComponent(framework, root);

store.subscribe(() => {
  rerenderTodoComponent();
});
