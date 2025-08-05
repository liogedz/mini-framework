class Store {
  constructor(initialState) {
    this.state = initialState || { todos: [], filter: 'all' };
    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    sessionStorage.setItem('todos', JSON.stringify(this.state.todos));  // Use sessionStorage (or localStorage instead)
    sessionStorage.setItem('filter', this.state.filter);
    this.listeners.forEach(listener => listener(this.state));
  }

  getState() {
    return this.state;
  }
}
// Load todos from sessionStorage, if available (can be changed for localStorage here)
export const store = new Store({
  todos: JSON.parse(sessionStorage.getItem('todos')) || [],
  filter: sessionStorage.getItem('filter') || 'all'
});