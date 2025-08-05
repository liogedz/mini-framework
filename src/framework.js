export class Framework {
  createElement(tag, props = {}, children = []) {
    const element = document.createElement(tag);

    Object.keys(props).forEach(key => {
      if (key.startsWith('on')) {
        const eventType = key.substring(2).toLowerCase();
        element.addEventListener(eventType, props[key]);
      } else {
        element.setAttribute(key, props[key]);
      }
    });

    children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else {
        element.appendChild(child);
      }
    });

    return element;
  }

  updateDOM(newStructure, root) {
    root.innerHTML = '';
    root.appendChild(newStructure);
  }
}
