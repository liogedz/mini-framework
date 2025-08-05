import { Framework } from './framework.js';
import { store } from './store.js';
import { todoComponent } from './components/todo.js';

// Get the root element
const root = document.getElementById('app');

// Initialize the framework
const framework = new Framework();

// Initial render
todoComponent(framework, root);

// Re-render when the state changes
store.subscribe(() => {
  todoComponent(framework, root);
});
