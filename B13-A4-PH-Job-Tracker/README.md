1. Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll

getElementById selects one element using its id. It returns a single element because id must be unique.

getElementsByClassName selects elements using a class name. It returns a collection of elements (HTMLCollection). Even if there is only one element, it still returns a collection.

querySelector selects the first element that matches a CSS selector. It is flexible because you can use id, class, tag name, etc.

querySelectorAll selects all elements that match a CSS selector. It returns a NodeList of elements.

2. How do you create and insert a new element into the DOM?

First, create a new element using document.createElement().
Then, add text or content to the element.
Finally, insert it into the page using methods like appendChild(), append(), prepend(), before(), or after().

3. What is Event Bubbling? And how does it work?

Event Bubbling is when an event starts from the target element and then moves upward to its parent elements.

For example, if you click a button inside a div, the button event runs first, then the div event runs, then the body event. The event moves from child to parent.

4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation is a technique where you add an event listener to a parent element instead of adding it to many child elements.

Because of event bubbling, the parent can detect which child was clicked.

It is useful because it improves performance, reduces code, and works for dynamically added elements.

5. Difference between preventDefault() and stopPropagation()

preventDefault() stops the default action of the browser, such as stopping a form submission or preventing a link from opening.

stopPropagation() stops the event from moving to parent elements. It prevents event bubbling.