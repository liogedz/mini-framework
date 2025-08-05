export function handleEvent(selector, eventType, callback) {
    // Ensure we only attach a single listener per event type for the whole document
    if (!document[`_${eventType}_bound`]) {
        document.addEventListener(eventType, event => {
            const delegateTarget = event.target.closest(selector);
            if (delegateTarget) {
                callback(event);
            }
        });
        document[`_${eventType}_bound`] = true; // Flag to avoid re-binding
    }
}

