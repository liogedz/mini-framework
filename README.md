# MINI-FRAMEWORK

## Overview

In this project, you will create your own JavaScript framework that implements key features such as a DOM abstraction, a routing system, state management, and event handling. Unlike a library, where you control when to call methods, a framework takes control and calls your code as needed.

## Audit

[Audit link](https://github.com/01-edu/public/tree/master/subjects/mini-framework/audit)

### Objectives

Your framework should provide the following functionalities:

- **DOMutils**
    - `Framework`: Allow users to create, manipulate, and nest DOM elements using a virtual representation of the DOM.
- **Router**
    - `setupRouter`: Synchronize the application state with the URL, enabling navigation without page reloads.
 - **Store**
    - `Store`: Manage application state in a way that is accessible across multiple components or pages.
- **Event Handler**
    - `handleEvent`: Implement a custom event handling system that differs from standard JavaScript methods.


## Getting Started

To view the project, you can use the live server from the `public/index.html` file. Alternatively, you can run a local server using Python:

>```bash
>python3 -m http.server 8000
>```

Then, navigate to http://localhost:8000/public/ in your browser.

## Features

### Framework

The `Framework` class provides a basic structure for managing a virtual DOM and updating the actual DOM based on virtual representations. It includes methods for creating virtual DOM elements, updating the actual DOM, and converting virtual DOM elements into real DOM elements.

#### constructor()

Initializes a new instance of the `Framework` class with an empty virtual DOM.

```javascript
createElement(tag, attrs = {}, children = [])
```

- `tag`:A string representing the HTML tag for the element.
- `attrs`: An optional object representing the attributes to be set on the element (default is an empty object).
- `children`: An optional array of child elements or text nodes (default is an empty array).
**Returns:** An object representing the virtual DOM element.

### Basic Usage

You can create a virtual DOM element like this:

```javascript
const virtualElement = framework.createElement('div', { class: 'my-class' }, ['Hello, World!']);
```
updateDOM(virtualDOM, parent = document.body)
Updates the actual DOM based on the provided virtual DOM.
- `virtualDOM`: The virtual DOM element to render.
- `parent`: The parent element in which to render the new element (default is document.body).

### Example  Usage

To update the actual DOM with your virtual element, use:

```javascript
framework.updateDOM(virtualElement);
```
_createRealElementFromVirtual(virtualDOM) (Private Method)
Converts a virtual DOM element into a real DOM element.

- `virtualDOM`: The virtual DOM element to convert.
**Returns:** A real DOM element.

### Router

You can use the navigate method to change the current route:

```javascript
import { router } from '../router.js';
router.navigate('/new-route');
```

### Event Handling

The function listens for the popstate event on the window object, which is triggered when the active history entry changes. When this event occurs, the current route is logged to the console.

```javascript
window.addEventListener('popstate', () => {
    const route = window.location.pathname;
    // Logic to handle different routes
    console.log(`Current route: ${route}`);
});
```

### Store

The `Store` class is a simple state management solution that allows you to maintain and manage application state. It supports subscribing to state changes, updating the state, and persisting state data in local storage.

#### constructor(initialState)

Initializes a new instance of the `Store` class.

**Parameters:**

- **initialState**: An optional object representing the initial state of the store. If not provided, it defaults to an object with an empty `todos` array.

### Methods

#### subscribe(listener)

Allows a listener function to be registered, which will be called whenever the state is updated.

**Parameters:**

- **listener**: A callback function that will receive the updated state.


### Basic Usage

You can subscribe to state updates like this:

```javascript
store.subscribe((newState) => {
    console.log('State updated:', newState);
});
```

setState(newState)
Updates the store's state with the new values provided and notifies all subscribed listeners.

**Parameters:**

- `newState`: An object containing the new state values to merge with the current state.

### Example Usage

To update the state with a new todo, you can use:

```javascript
store.setState({ todos: [...store.getState().todos, newTodo] });
```

getState()
Retrieves the current state of the store.

**Returns:** The current state object.

To retrieve the current state, you can do:
```javascript
const currentState = store.getState();
```

#### Persistence
The state is saved to local storage whenever it is updated, allowing for persistence across page reloads. The `todos` array is retrieved from local storage during the initialization of the `Store`.

### Example Initialization

You can initialize the store with the existing todos in local storage like this:

```javascript
export const store = new Store({ todos: JSON.parse(localStorage.getItem('todos')) || [], filter: 'all' });
```

### Event Handler

`handleEvent` is a function that simplifies event handling for selected elements on the page. It allows you to set up an event handler that will trigger only for elements matching a specified selector.

### Basic Usage

To add an event handler for an element, use the following syntax:

```javascript
handleEvent(selector, eventType, callback);
```

- `selector`: A string representing the CSS selector for the element.
- `eventType`: The type of event to handle (e.g., 'click', 'keyup', etc.).
- `callback`: A callback function that will be invoked when the event occurs.

### Example Usage

Here is an example of how to use the `handleEvent` function:

```javascript
// Event handler for a button with the class 'my-button'
handleEvent('.my-button', 'click', (event) => {
    alert('Button was clicked!');
});
```

In this example, when the button with the class my-button is clicked, an alert will be displayed with the message "Button was clicked!".