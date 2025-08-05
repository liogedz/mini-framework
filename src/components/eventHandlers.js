import { handleEvent } from '../events.js';
import { router } from '../router.js';
import { store } from '../store.js';
import { rerenderTodoComponent } from './todo.js';

export function initializeEventHandlers() {


    handleEvent('#new-task, [contenteditable="true"]', 'keyup', event => {
        const target = event.target;

        // Handle adding new task
        if (target.matches('#new-task') && event.key === 'Enter') {
            const newTask = target.value.trim();
            if (newTask) {
                addTask(newTask);
            }
            target.value = '';
        }
        // Handle editing todos
        if (target.hasAttribute('contenteditable')) {
            const uniqueId = target.getAttribute('data-todo-id');
            if (event.key === 'Enter') {
                finishEditing(uniqueId, target.textContent.trim());
                target.removeAttribute('contenteditable');
                target.classList.remove('editing');
            } else if (event.key === 'Escape') {
                cancelEditing(uniqueId);
                target.removeAttribute('contenteditable');
                target.classList.remove('editing');
            }
        }
    });

    // Handle toggling task completion using the data attribute
    handleEvent('input[type="checkbox"]', 'change', event => {
        const uniqueId = event.target.getAttribute('data-todo-id');
        const todoToToggle = store.getState().todos.find(todo => todo.text.replace(/\s+/g, '-').toLowerCase() === uniqueId);
        if (todoToToggle) {
            toggleTaskCompletion(todoToToggle);
        }
    });

    // Handle footer filter buttons
    handleEvent('.footer', 'click', event => {
        let newFilter;
        if (event.target.matches('#filter-all')) {
            newFilter = 'all';
        } else if (event.target.matches('#filter-active')) {
            newFilter = 'active';
        } else if (event.target.matches('#filter-completed')) {
            newFilter = 'completed';
        }

        if (newFilter) {
            store.setState({ filter: newFilter });
            router.navigate(newFilter === 'all' ? '/' : `/${newFilter}`);
            rerenderTodoComponent();
        } else if (event.target.matches('#clear-completed')) {
            clearCompletedTasks();
        }
    });

    // Handle double-click for editing
    handleEvent('span[data-todo-id]', 'dblclick', event => {
        const uniqueId = event.target.getAttribute('data-todo-id');
        startEditing(uniqueId);
    });

    // Handle focus out (if the user clicks outside while editing, it will auto-save)
    handleEvent('span[data-todo-id]', 'focusout', event => {
        const uniqueId = event.target.getAttribute('data-todo-id');
        finishEditing(uniqueId, event.target.textContent.trim());
    });
}

function addTask(newTask) {
    const todos = store.getState().todos;
    const updatedTodos = [...todos, { text: newTask, completed: false }];
    store.setState({ todos: updatedTodos });
}

function toggleTaskCompletion(todoToToggle) {
    const todos = store.getState().todos;
    const updatedTodos = todos.map(todo =>
        todo.text === todoToToggle.text ? { ...todo, completed: !todo.completed } : todo
    );
    store.setState({ todos: updatedTodos });
}

function clearCompletedTasks() {
    const todos = store.getState().todos;
    const updatedTodos = todos.filter(todo => !todo.completed);
    store.setState({ todos: updatedTodos });
}

function startEditing(uniqueId) {
    const todoElement = document.querySelector(`span[data-todo-id="${uniqueId}"]`);
    todoElement.contentEditable = true;
    todoElement.focus(); // Automatically focus the element for editing

    // Add keyup event for "Enter" and "Esc"
    handleEvent(`span[data-todo-id="${uniqueId}"]`, 'keyup', event => {
        if (event.key === 'Enter') {
            finishEditing(uniqueId, todoElement.textContent.trim());
        } else if (event.key === 'Escape') {
            cancelEditing(uniqueId);
        }
    });
}

function finishEditing(uniqueId, newText) {
    const todos = store.getState().todos;
    const updatedTodos = todos.map(todo =>
        todo.text.replace(/\s+/g, '-').toLowerCase() === uniqueId
            ? { ...todo, text: newText }
            : todo
    );
    store.setState({ todos: updatedTodos });
}

function cancelEditing(uniqueId) {
    const taskTextElement = document.querySelector(`span[data-todo-id="${uniqueId}"]`);
    if (taskTextElement) {
        taskTextElement.removeAttribute('contenteditable');
        taskTextElement.classList.remove('editing');
    }
}
