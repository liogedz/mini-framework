class Router {
  constructor(routes) {
    this.routes = routes;
    this.currentRoute = window.location.pathname;
  }

  navigate(path) {
    this.currentRoute = path;
    window.history.pushState({}, '', path);
    this.render();
  }

  render() {
    const route = this.routes[this.currentRoute] || this.routes['/'];
    route();
  }
}

export const router = new Router({
  '/': () => {
    console.log('All Tasks');
  },
  '/completed': () => {
    console.log('Completed Tasks');
  },
  '/active': () => {
    console.log('Active Tasks');
  }
});

// Re-render the component when the user uses the back/forward buttons in the browser
window.onpopstate = () => router.render();

