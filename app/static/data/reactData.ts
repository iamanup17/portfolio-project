export const react = [
  {
    category: "React",
    question: "What is React and why is it used?",
    answer:
      "React is a JavaScript library for building fast and interactive user interfaces (UI) using a component-based architecture. It allows developers to build reusable UI components that manage their own state.",
    code: `
function Welcome() {
  return <h1>Hello, React!</h1>;
}
    `,
  },
  {
    category: "React",
    question: "What is a component in React?",
    answer:
      "A component is an independent, reusable piece of UI. It can be either a function (functional component) or a class (class component).",
    code: `
function Button({ label }) {
  return <button>{label}</button>;
}
    `,
  },
  {
    category: "React",
    question: "What is JSX?",
    answer:
      "JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code inside JavaScript.",
    code: `
const element = <h2>Hello JSX</h2>;
    `,
  },
  {
    category: "React",
    question: "What is the Virtual DOM?",
    answer:
      "The Virtual DOM is a lightweight copy of the real DOM that React uses to track changes and update the UI efficiently.",
  },
  {
    category: "React",
    question: "What is the difference between Functional and Class components?",
    answer:
      "Class components use class syntax and lifecycle methods, whereas functional components are simpler and use hooks for state and effects.",
    code: `
// Functional Component
function Hello() {
  return <div>Hello!</div>;
}

// Class Component
class Hello extends React.Component {
  render() {
    return <div>Hello!</div>;
  }
}
    `,
  },
  {
    category: "React",
    question: "What is useState and how do you use it?",
    answer:
      "useState is a hook that allows you to add state to functional components.",
    code: `
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
    `,
  },
  {
    category: "React",
    question: "What is useEffect and when do you use it?",
    answer:
      "useEffect is a hook that lets you perform side effects (like fetching data, timers, or manually modifying DOM) in function components.",
    code: `
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    console.log('Component mounted!');
  }, []);

  return <div>Hello</div>;
}
    `,
  },
  {
    category: "React",
    question: "What are props in React?",
    answer:
      "Props (short for properties) are how components receive data from parent components.",
    code: `
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}

// Usage:
<Greeting name="Anup" />
    `,
  },
  {
    category: "React",
    question: "What is conditional rendering in React?",
    answer:
      "Conditional rendering is displaying content based on a condition using JavaScript operators like if, &&, ? :.",
    code: `
function Welcome({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}
    </div>
  );
}
    `,
  },
  {
    category: "React",
    question: "What is lifting state up in React?",
    answer:
      "Lifting state up means moving the state to the nearest common ancestor component to share it between children.",
    code: `
function Parent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Child count={count} />
      <Button onClick={() => setCount(count + 1)} />
    </>
  );
}
    `,
  },
  {
    category: "React",
    question: "What are controlled and uncontrolled components in React?",
    answer:
      "A controlled component is a form input element whose value is controlled by React state. An uncontrolled component manages its own state via the DOM.",
    code: `
// Controlled
function ControlledInput() {
  const [value, setValue] = useState("");
  return <input value={value} onChange={e => setValue(e.target.value)} />;
}

// Uncontrolled
function UncontrolledInput() {
  const inputRef = useRef();
  const handleSubmit = () => {
    alert(inputRef.current.value);
  };
  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
    `,
  },
  {
    category: "React",
    question: "What are keys in React and why are they important?",
    answer:
      "Keys help React identify which items have changed, are added, or removed in a list.",
    code: `
const items = ['a', 'b', 'c'];
items.map(item => <li key={item}>{item}</li>);
    `,
  },
  {
    category: "React",
    question: "What are fragments in React?",
    answer:
      "Fragments let you group multiple elements without adding extra nodes to the DOM.",
    code: `
return (
  <>
    <h1>Title</h1>
    <p>Description</p>
  </>
);
    `,
  },
  {
    category: "React",
    question: "What is the difference between useEffect and useLayoutEffect?",
    answer:
      "useEffect runs after painting the DOM. useLayoutEffect runs synchronously before the browser repaints.",
    code: `
useLayoutEffect(() => {
  console.log("Runs before paint");
});

useEffect(() => {
  console.log("Runs after paint");
});
    `,
  },
  {
    category: "React",
    question: "How do you pass data from child to parent in React?",
    answer:
      "You pass a function from parent to child. The child calls that function with data.",
    code: `
function Parent() {
  const handleData = (value) => console.log(value);
  return <Child sendData={handleData} />;
}

function Child({ sendData }) {
  return <button onClick={() => sendData("Hello")}>Send</button>;
}
    `,
  },
  {
    category: "React",
    question: "What is React.memo and when do you use it?",
    answer:
      "React.memo prevents a component from re-rendering if its props don't change.",
    code: `
const MyComponent = React.memo(function({ name }) {
  console.log("Rendered");
  return <p>{name}</p>;
});
    `,
  },
  {
    category: "React",
    question: "What are refs in React?",
    answer:
      "Refs provide a way to access DOM elements or component instances directly.",
    code: `
const inputRef = useRef();

return (
  <>
    <input ref={inputRef} />
    <button onClick={() => inputRef.current.focus()}>Focus</button>
  </>
);
    `,
  },
  {
    category: "React",
    question: "What is the useContext hook?",
    answer:
      "useContext gives access to context values in functional components.",
    code: `
const ThemeContext = React.createContext();

function Component() {
  const theme = useContext(ThemeContext);
  return <p>Theme is {theme}</p>;
}
    `,
  },
  {
    category: "React",
    question: "What is a custom hook in React?",
    answer:
      "A custom hook is a function that uses built-in hooks and encapsulates logic you want to reuse.",
    code: `
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}
    `,
  },
  {
    category: "React",
    question: "What is prop drilling and how do you avoid it?",
    answer:
      "Prop drilling is passing props through many levels unnecessarily. You can avoid it using context or state management tools.",
  },
  {
    category: "React",
    question: "How does React handle reconciliation?",
    answer:
      "React compares the new Virtual DOM tree with the previous one using diffing algorithms and only updates the changed nodes.",
  },
  {
    category: "React",
    question: "What is the difference between mounting and unmounting?",
    answer:
      "Mounting: when a component is inserted into the DOM. Unmounting: when it's removed from the DOM.",
    code: `
useEffect(() => {
  console.log("Mounted");
  return () => console.log("Unmounted");
}, []);
    `,
  },
  {
    category: "React",
    question: "What is a Higher-Order Component (HOC)?",
    answer:
      "A HOC is a function that takes a component and returns a new component with additional behavior.",
    code: `
function withLogger(WrappedComponent) {
  return function Enhanced(props) {
    console.log("Props:", props);
    return <WrappedComponent {...props} />;
  };
}
    `,
  },
  {
    category: "React",
    question: "What is lazy loading in React?",
    answer:
      "Lazy loading lets you load components only when they are needed, reducing initial bundle size.",
    code: `
const LazyComp = React.lazy(() => import('./LazyComp'));

<Suspense fallback={<div>Loading...</div>}>
  <LazyComp />
</Suspense>
    `,
  },
  {
    category: "React",
    question: "How do you handle forms in React?",
    answer: "Use controlled inputs and handle their values through state.",
    code: `
function MyForm() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}
    `,
  },
  {
    category: "React",
    question: "What is the difference between useCallback and useMemo?",
    answer:
      "useCallback returns a memoized version of a callback function. useMemo returns a memoized value.",
    code: `
const memoizedFn = useCallback(() => doSomething(), [dep]);
const memoizedValue = useMemo(() => computeExpensiveValue(), [dep]);
    `,
  },
  {
    category: "React",
    question: "What is error boundary in React?",
    answer:
      "An error boundary is a class component that catches JavaScript errors in its child components and displays a fallback UI.",
    code: `
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    return this.state.hasError ? <h1>Something went wrong.</h1> : this.props.children;
  }
}
    `,
  },
  {
    category: "React",
    question: "How do you optimize performance in React apps?",
    answer:
      "Strategies: useMemo, useCallback, React.memo, lazy loading, code splitting, avoid unnecessary re-renders, throttle/debounce input handlers.",
  },
  {
    category: "React",
    question: "What is the difference between state and props?",
    answer:
      "Props are inputs to a component (read-only). State is local, mutable data owned by the component.",
    code: `
function Child({ count }) {
  return <p>{count}</p>;
}

function Parent() {
  const [count, setCount] = useState(0);
  return <Child count={count} />;
}
    `,
  },
  {
    category: "React",
    question: "What is a Pure Component in React?",
    answer:
      "A PureComponent in class-based React is a component that implements shallow prop/state comparison to avoid unnecessary re-renders.",
    code: `
class MyComponent extends React.PureComponent {
  render() {
    return <div>{this.props.value}</div>;
  }
}
    `,
  },
  {
    category: "React",
    question: "How do you handle global state in React?",
    answer: "Options: useContext + useReducer, Redux, Zustand, Jotai/Recoil.",
  },
  {
    category: "React",
    question: "What is hydration in React?",
    answer:
      "Hydration is when React attaches event handlers and makes a static server-rendered app interactive on the client side.",
  },
  {
    category: "React",
    question: "How do you test React components?",
    answer:
      "Tools: React Testing Library (preferred), Jest (for assertions/mocks), Cypress (for E2E).",
    code: `
test('renders button', () => {
  render(<Button />);
  expect(screen.getByRole('button')).toBeInTheDocument();
});
    `,
  },
  {
    category: "React",
    question: "What are render props in React?",
    answer:
      "A technique for sharing code between components using a prop whose value is a function.",
    code: `
function DataProvider({ render }) {
  const data = { name: 'React' };
  return render(data);
}

// Usage
<DataProvider render={(data) => <p>{data.name}</p>} />
    `,
  },
  {
    category: "React",
    question: "How do you use useReducer in React?",
    answer:
      "useReducer is used for managing more complex state logic than useState.",
    code: `
const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0 });
    `,
  },
  {
    category: "React",
    question: "How does React handle re-renders?",
    answer:
      "Re-renders happen when: props change, state updates, parent re-renders. React compares the Virtual DOM and updates only changed elements.",
  },
  {
    category: "React",
    question: "What is useImperativeHandle?",
    answer: "Customizes the instance value exposed when using forwardRef.",
    code: `
useImperativeHandle(ref, () => ({
  focus: () => {
    inputRef.current.focus();
  }
}));
    `,
  },
  {
    category: "React",
    question:
      "What is the difference between client-side and server-side rendering in React?",
    answer:
      "Client-side: React renders everything in the browser. Server-side: HTML is generated on the server, React hydrates it.",
  },
  {
    category: "React",
    question: "What are best practices to improve React app performance?",
    answer:
      "Techniques: React.memo, useMemo/useCallback, virtualize long lists, lazy loading & Suspense, debounce user input, avoid anonymous inline functions in props.",
  },
  {
    category: "React",
    question: "What is the difference between Props and State?",
    answer:
      "Props are used to pass data from parent to child components. They are read-only.\nState is used to store data that can change over time. Each component can have its own state.",
  },
  {
    category: "React",
    question: "What is the Context API?",
    answer:
      "Context API allows us to share state or data globally across components without prop drilling. It's useful for things like user authentication, themes, or language settings.",
  },

  {
    category: "React",
    question: "What is React Router?",
    answer:
      "React Router is a library used for navigation in React apps. It allows routing to different components based on the URL without refreshing the page.",
  },
  {
    category: "React",
    question: "What is Code Splitting?",
    answer:
      "Code splitting means dividing your code into smaller chunks that are loaded only when needed. React supports this using React.lazy() and Suspense.",
  },
  {
    category: "React",
    question: "What is the difference between useEffect and useLayoutEffect?",
    answer:
      "Both are hooks to run side effects, but:\nuseEffect runs after the component is painted on the screen.\nuseLayoutEffect runs before the browser paints the screen. It's useful when you want to measure layout or make DOM updates without flicker.",
  },
  {
    category: "React",
    question: "What is useMemo and when should you use it?",
    answer:
      "useMemo is a hook that memoizes the result of a computation. It's used to optimize performance by avoiding expensive calculations on every render.\nUse it when a function calculation is heavy or repeated unnecessarily.",
    code: `
const expensiveValue = useMemo(() => computeHeavyTask(data), [data]);
    `,
  },
  {
    category: "React",
    question: "What is useCallback and how is it different from useMemo?",
    answer:
      "useCallback returns a memoized version of a function so that it doesn't get recreated on every render.\nuseMemo memoizes values\nuseCallback memoizes functions",
  },
  {
    category: "React",
    question: "What are React Portals?",
    answer:
      "Portals let you render a component outside of the main root DOM hierarchy. It's commonly used for modals, tooltips, dropdowns.",
  },
  {
    category: "React",
    question: "What are Error Boundaries?",
    answer:
      "Error boundaries are React components that catch JavaScript errors in their child component tree, log them, and show a fallback UI.\nThey only work in class components using componentDidCatch and getDerivedStateFromError.",
  },
  {
    category: "React",
    question: "What is Concurrent Mode (React 18)?",
    answer:
      "Concurrent Mode is a React feature that allows interruptible rendering. It makes rendering non-blocking, so the UI stays responsive even when doing heavy updates.",
  },
  {
    category: "React",
    question: "What is Suspense and how is it used?",
    answer:
      "Suspense is used to show fallback UI (like a loader) while some component is waiting to load data or lazy-loaded code.",
    code: `
<Suspense fallback={<Loader />}>
  <LazyComponent />
</Suspense>
    `,
  },

  {
    category: "React",
    question: "What are custom hooks and why do we need them?",
    answer:
      "Custom hooks let you extract and reuse logic across multiple components. A custom hook is just a JavaScript function that starts with 'use' and can use other hooks inside.",
    code: `
function useUserData() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetchUser().then(setData);
  }, []);
  return data;
}
    `,
  },
  {
    category: "React",
    question: "Context API vs Redux — Which one to use and when?",
    answer:
      "Context API is good for small apps or when sharing a few values like theme or auth.\nRedux is better for complex apps with large state management needs, multiple actions, middlewares, and async logic.",
  },
];

// ***********************REACT_CODING

export const reactCoding = [
  {
    category: "React-Coding",
    question: "Create a counter component with useState",
    answer:
      "Use React's `useState` hook to manage and update the counter state.",
    code: `
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Fetch data from an API and display it using useEffect",
    answer: "Use `useEffect` to fetch data and `useState` to store it.",
    code: `
import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(res => res.json())
      .then(data => setData(data));
  }, []);
  return <div>{JSON.stringify(data)}</div>;
}
    `,
  },
  {
    category: "React-Coding",
    question: "Implement a controlled input form",
    answer: "Bind input value to state and update it with `onChange`.",
    code: `
function Form() {
  const [inputValue, setInputValue] = useState('');
  return (
    <input 
      type="text" 
      value={inputValue} 
      onChange={(e) => setInputValue(e.target.value)} 
    />
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a Todo List (Add/Delete todos)",
    answer: "Manage a list of todos with `useState` and array operations.",
    code: `
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const addTodo = () => {
    setTodos([...todos, input]);
    setInput('');
  };
  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            {todo} <button onClick={() => deleteTodo(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Pass data from parent to child component (Props drilling)",
    answer: "Use props to pass data down the component tree.",
    code: `
function Parent() {
  const [message] = useState("Hello from Parent!");
  return <Child message={message} />;
}

function Child({ message }) {
  return <p>{message}</p>;
}
    `,
  },
  {
    category: "React-Coding",
    question: "Lift state up to share between siblings",
    answer: "Move state to the nearest common ancestor and pass it via props.",
    code: `
function Parent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <SiblingA count={count} />
      <SiblingB setCount={setCount} />
    </div>
  );
}

function SiblingA({ count }) {
  return <p>Count: {count}</p>;
}

function SiblingB({ setCount }) {
  return <button onClick={() => setCount(c => c + 1)}>Increment</button>;
}
    `,
  },
  {
    category: "React-Coding",
    question: "Use Context API to avoid prop drilling",
    answer: "Create a context and wrap components with a provider.",
    code: `
import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  return <ThemedButton />;
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Current Theme: {theme}
    </button>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Optimize performance with React.memo",
    answer: "Prevent unnecessary re-renders of functional components.",
    code: `
const MemoizedComponent = React.memo(function MyComponent({ prop }) {
  return <div>{prop}</div>;
});
    `,
  },
  {
    category: "React-Coding",
    question: "Implement useReducer for complex state logic",
    answer: "Manage state with a reducer function (like Redux).",
    code: `
import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a custom hook (e.g., useLocalStorage)",
    answer: "Encapsulate reusable logic in a custom hook.",
    code: `
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

// Usage:
function App() {
  const [name, setName] = useLocalStorage("name", "John");
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
    `,
  },
  {
    category: "React-Coding",
    question: "Handle side effects with useEffect cleanup",
    answer: "Return a cleanup function to avoid memory leaks.",
    code: `
useEffect(() => {
  const timer = setInterval(() => console.log('Tick'), 1000);
  return () => clearInterval(timer); // Cleanup on unmount
}, []);
    `,
  },
  {
    category: "React-Coding",
    question: "Implement a debounced search input",
    answer: "Use `setTimeout` in `useEffect` to delay API calls.",
    code: `
function SearchInput() {

  // option 1

  const [inputValue, setInputValue] = useState("");
  const [debounceValue, setDebounceValue] = useState("");

  const handleOnChange = (e: any) => {
    setInputValue(e.target.value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(inputValue);
    }, 2000);
    return () => clearTimeout(handler);
  }, [inputValue]);

  <div>
      <input
          type="text"
          placeholder="Type somthing here.."
          value={inputValue}
          onChange={handleOnChange}
      />
        <p>Value:{debounceValue}</p>
  </div>  

  // option 2

  const [query, setQuery] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query) fetchResults(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}

// *******************************************************
// custom hook for debounce 

import { useState, useEffect } from 'react';

const useDebounce = (initialValue = '', delay = 500) => {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return [value, debouncedValue, handleChange];
};
export default useDebounce;

// usage 

import useDebounce from './useDebounce';

const SearchComponent = () => {
  const [value, debouncedValue, handleChange] = useDebounce('', 2000);

  return (
    <div>
      <input
        type="text"
        placeholder="Type something here..."
        value={value}
        onChange={handleChange}
      />
      <p>Debounced Value: {debouncedValue}</p>
    </div>
  );
};
export default SearchComponent;

    `,
  },
  {
    category: "React-Coding",
    question: "Create a reusable modal component",
    answer: "Use portals or conditional rendering with state.",
    code: `
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button onClick={onClose}>Close</button>
        {children}
      </div>
    </div>
  );
}

    `,
  },
  {
    category: "React-Coding",
    question: "Create a Higher-Order Component (HOC)",
    answer:
      "A function that takes a component and returns an enhanced component.",
    code: `
function withLogger(WrappedComponent) {
  return function(props) {
    useEffect(() => {
      console.log('Component mounted');
      return () => console.log('Component unmounted');
    }, []);
    return <WrappedComponent {...props} />;
  };
}

const EnhancedComponent = withLogger(MyComponent);
    `,
  },
  {
    category: "React-Coding",
    question: "Use React.forwardRef to pass refs to child components",
    answer: "Forward refs to access DOM elements in child components.",
    code: `
const FancyButton = React.forwardRef((props, ref) => (
  <button ref={ref} className="fancy">
    {props.children}
  </button>
));

// Usage:
const ref = useRef();
<FancyButton ref={ref}>Click</FancyButton>;
    `,
  },
  {
    category: "React-Coding",
    question: "Implement error boundaries",
    answer: "Use `componentDidCatch` to handle errors in child components.",
    code: `
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  componentDidCatch(error, info) {
    this.setState({ hasError: true });
    console.error(error, info);
  }
  render() {
    return this.state.hasError ? <h1>Something went wrong.</h1> : this.props.children;
  }
}

// Usage:
<ErrorBoundary>
  <BuggyComponent />
</ErrorBoundary>
    `,
  },
  {
    category: "React-Coding",
    question: "Lazy load a component with React.lazy and Suspense",
    answer: "Dynamically import components for code splitting.",
    code: `
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </React.Suspense>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Optimize lists with React's key prop",
    answer: "Use unique keys to help React identify list items efficiently.",
    code: `
function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// Usage:
const [isOpen, setIsOpen] = useState(false);
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
  <h1>Modal Content</h1>
</Modal>
    `,
  },
  {
    category: "React-Coding",
    question: "Test a React component with Jest/RTL",
    answer: "Use `@testing-library/react` to simulate user interactions.",
    code: `
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('increments counter', () => {
  render(<Counter />);
  fireEvent.click(screen.getByText('Increment'));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
    `,
  },
  {
    category: "React-Coding",
    question: "Use React Router to navigate programmatically",
    answer: "Access the `history` object via `useHistory` hook.",
    code: `
import { useHistory } from 'react-router-dom';

function HomeButton() {
  const history = useHistory();
  return (
    <button onClick={() => history.push('/home')}>
      Go Home
    </button>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a functional component that displays 'Hello, World!'",
    answer:
      "A basic functional component that renders a simple greeting message.",
    code: `
function HelloWorld() {
  return <h1>Hello, World!</h1>;
}
    `,
  },
  {
    category: "React-Coding",
    question: "Build a counter component with increment and decrement buttons",
    answer:
      "A component with state management for a counter with + and - buttons.",
    code: `
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question:
      "Create a component that shows and hides text when a button is clicked",
    answer: "A toggle component that controls the visibility of text content.",
    code: `
import { useState } from 'react';

function ToggleText() {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setVisible(!visible)}>Toggle</button>
      {visible && <p>This is the toggled text.</p>}
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Display a list of items from an array using map",
    answer: "Rendering an array of items as a list using the map function.",
    code: `
const items = ['Apple', 'Banana', 'Cherry'];

function FruitList() {
  return (
    <ul>
      {items.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question:
      "Create a controlled input that shows the entered value in real-time",
    answer: "An input field that displays its value as it's being typed.",
    code: `
import { useState } from 'react';

function ControlledInput() {
  const [text, setText] = useState('');
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <p>You typed: {text}</p>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Build a component that changes background color on button click",
    answer:
      "A component that updates its background color when a button is clicked.",
    code: `
import { useState } from 'react';

function ColorChanger() {
  const [color, setColor] = useState('white');
  return (
    <div style={{ backgroundColor: color, padding: '20px' }}>
      <button onClick={() => setColor('lightblue')}>Change Color</button>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a component that renders conditionally based on props",
    answer: "A component that displays different content based on its props.",
    code: `
function Greeting({ isLoggedIn }) {
  return <h2>{isLoggedIn ? 'Welcome back!' : 'Please log in'}</h2>;
}
    `,
  },
  {
    category: "React-Coding",
    question:
      "Create a simple form with name and email inputs and log data on submit",
    answer: "A form component that captures and logs user input on submission.",
    code: `
import { useState } from 'react';

function SimpleForm() {
  const [form, setForm] = useState({ name: '', email: '' });

  const handleSubmit = e => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Show a 'Loading...' text for 2 seconds before showing content",
    answer:
      "A component that displays a loading state before showing its content.",
    code: `
import { useState, useEffect } from 'react';

function DelayedContent() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timeout);
  }, []);

  return <div>{loading ? 'Loading...' : 'Here is your content!'}</div>;
}
    `,
  },
  {
    category: "React-Coding",
    question:
      "Create a button that disables itself for 3 seconds after clicking",
    answer: "A button that temporarily disables itself after being clicked.",
    code: `
import { useState } from 'react';

function CooldownButton() {
  const [disabled, setDisabled] = useState(false);

  const handleClick = () => {
    setDisabled(true);
    setTimeout(() => setDisabled(false), 3000);
  };

  return <button disabled={disabled} onClick={handleClick}>Click Me</button>;
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a todo app where you can add and remove tasks",
    answer: "A basic todo application with add and remove functionality.",
    code: `
import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, input]);
    setInput("");
  };

  const removeTodo = (index) => {
    const updated = [...todos];
    updated.splice(index, 1);
    setTodos(updated);
  };

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo, i) => (
          <li key={i} onClick={() => removeTodo(i)}>
            {todo}
          </li>
        ))}
      </ul>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Filter a list of items based on search input",
    answer: "A searchable list component that filters items as you type.",
    code: `
import { useState } from "react";

function SearchList() {
  const data = ["Apple", "Banana", "Orange", "Mango"];
  const [query, setQuery] = useState("");

  const filtered = data.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />
      <ul>
        {filtered.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a custom hook that toggles a boolean value",
    answer: "A reusable hook for toggling boolean state values.",
    code: `
import { useState } from "react";

function useToggle(initialValue = false) {
  const [state, setState] = useState(initialValue);
  const toggle = () => setState((prev) => !prev);
  return [state, toggle];
}

// Usage
function ToggleExample() {
  const [isOpen, toggleOpen] = useToggle();
  return (
    <div>
      <button onClick={toggleOpen}>Toggle</button>
      {isOpen && <p>Content is visible</p>}
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Fetch data from an API and display loading state",
    answer: "A component that fetches data and shows a loading indicator.",
    code: `
import { useEffect, useState } from "react";

function UserList() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return loading ? <p>Loading...</p> : (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a modal component with open/close behavior",
    answer: "A reusable modal component that can be toggled open and closed.",
    code: `
import { useState } from "react";

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <button onClick={onClose}>X</button>
        {children}
      </div>
    </div>
  );
}

// Usage
function App() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <p>This is modal content</p>
      </Modal>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a dropdown that closes when clicked outside",
    answer:
      "A dropdown menu that automatically closes when clicking outside of it.",
    code: `
import { useRef, useState, useEffect } from "react";

function ClickOutsideDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef}>
      <button onClick={() => setOpen(!open)}>Toggle Dropdown</button>
      {open && (
        <ul>
          <li>Profile</li>
          <li>Settings</li>
        </ul>
      )}
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create undo/redo functionality for a counter",
    answer:
      "A counter with history tracking that supports undo and redo operations.",
    code: `
import { useState } from "react";

function UndoRedoCounter() {
  const [history, setHistory] = useState([0]);
  const [index, setIndex] = useState(0);

  const increment = () => {
    const newValue = history[index] + 1;
    const updated = history.slice(0, index + 1);
    setHistory([...updated, newValue]);
    setIndex(index + 1);
  };

  const undo = () => index > 0 && setIndex(index - 1);
  const redo = () => index < history.length - 1 && setIndex(index + 1);

  return (
    <div>
      <p>Count: {history[index]}</p>
      <button onClick={increment}>+1</button>
      <button onClick={undo} disabled={index === 0}>Undo</button>
      <button onClick={redo} disabled={index === history.length - 1}>Redo</button>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a step wizard with next/previous buttons",
    answer: "A multi-step wizard component with navigation controls.",
    code: `
import { useState } from "react";

function StepWizard() {
  const steps = ["Step 1", "Step 2", "Step 3"];
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <p>{steps[current]}</p>
      <button disabled={current === 0} onClick={() => setCurrent(current - 1)}>Previous</button>
      <button disabled={current === steps.length - 1} onClick={() => setCurrent(current + 1)}>Next</button>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Create a tab interface to switch between contents",
    answer:
      "A tabbed interface component that shows different content per tab.",
    code: `
import { useState } from "react";

function Tabs() {
  const [tab, setTab] = useState("home");
  return (
    <div>
      <button onClick={() => setTab("home")}>Home</button>
      <button onClick={() => setTab("about")}>About</button>
      <div>
        {tab === "home" && <p>This is Home</p>}
        {tab === "about" && <p>This is About</p>}
      </div>
    </div>
  );
}
    `,
  },
  {
    category: "React-Coding",
    question: "Build a character counter with color feedback",
    answer:
      "A text input with a character counter that changes color based on length.",
    code: `
import { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");
  const length = text.length;

  const color = length > 20 ? "red" : length > 10 ? "orange" : "green";

  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <p style={{ color }}>{length} characters</p>
    </div>
  );
}
    `,
  },
];
