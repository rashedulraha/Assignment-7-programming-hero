### Create a README file to answer the following question-

- What is JSX, and why is it used?
- What is the difference between State and Props?
- What is the useState hook, and how does it work?
- How can you share state between components in React?
- How is event handling done in React?

## Answer to the question number one

JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like code directly within JavaScript. It's primarily used in React to build UI components, making code more readable, declarative, and easier to visualize the structure of the interface while enabling dynamic rendering.

## Answer to the question number two

State and Props are both key concepts in React, but they serve different purposes

- **State**:

  - Internal to a component, managed and updated within it using `useState` or `useReducer`.
  - Used to hold data that can change over time (e.g., user input, toggles).
  - Mutable by the component itself (e.g., `setState` updates it).
  - Example: A counter value that increments on button click.

- **Props**:
  - External data passed to a component from its parent component.
  - Read-only and immutable within the receiving component.
  - Used to configure or customize a component (e.g., passing a title or list of items).
  - Example: A title prop passed to a `Header` component.

**Key Difference**: State is local and changeable by the component, while Props are passed from outside and remain fixed unless the parent updates them.

## Answer to the question number three

The useState hook is a React function that enables functional components to manage state by declaring and updating state variables. It returns an array with the current state value and a function to update it, triggering a re-render when the state changes. It replaces class-based state management, allowing local, persistent state across re-renders with multiple instances possible for different state needs.

## Answer to the question number four

    In React, state can be shared between components using several approaches depending on the relationship and complexity:

    Lifting State Up: Move the state to the nearest common ancestor component. This parent component manages the state with useState or useReducer and passes it down as props to child components, along with functions to update it (e.g., via callbacks).
    Props and Callbacks: Pass the state and a function to modify it (e.g., setState) as props to child components. Children call the function to update the parent's state, enabling two-way data flow.
    Context API: Use createContext and useContext to share state globally across the component tree without prop drilling. A Provider wraps the components, making the state accessible to any descendant.
    State Management Libraries: For complex apps, use libraries like Redux or Zustand, which centralize state in a store and connect components to access or dispatch updates.
    Custom Hooks: Create reusable custom hooks with useState to encapsulate and share state logic across components.

    The choice depends on the app's scale: lifting state up for simple cases, Context for moderate sharing, and libraries for large-scale state management.

## Answer to the question number five

Event handling in React uses synthetic events with camelCase names (onClick) to attach handlers as props. Define functions to manage logic, pass parameters with arrow functions, and update state with hooks like useState, ensuring cross-browser compatibility.
