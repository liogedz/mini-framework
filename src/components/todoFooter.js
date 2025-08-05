import { store } from '../store.js';

export function renderFooter(framework, currentFilter) {
    const todos = store.getState().todos;
    const activeCount = todos.filter(todo => !todo.completed).length;

    const countSpan = framework.createElement('span', { class: 'todo-count' }, [`${activeCount} items left`]);

    const allButton = framework.createElement('button', { id: 'filter-all', class: currentFilter === 'all' ? 'active' : '' }, ['All']);
    const activeButton = framework.createElement('button', { id: 'filter-active', class: currentFilter === 'active' ? 'active' : '' }, ['Active']);
    const completedButton = framework.createElement('button', { id: 'filter-completed', class: currentFilter === 'completed' ? 'active' : '' }, ['Completed']);
    const clearCompletedButton = framework.createElement('button', { id: 'clear-completed' }, ['Clear Completed']);

    const footer = framework.createElement('footer', { class: 'footer' }, [
        countSpan, allButton, activeButton, completedButton, clearCompletedButton
    ]);

    return footer;
}
