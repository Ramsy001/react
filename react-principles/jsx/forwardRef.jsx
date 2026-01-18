//forwardRef lets your component pass a reference to one of its children. It's like giving a direct reference to a DOM element inside your component.

//Common uses for forwardRef:

//Focusing input elements
//Triggering animations
//Measuring DOM elements
//Integrating with third-party libraries

//Basic Example

//main.jsx

import { createRoot } from 'react-dom/client';
import { forwardRef, useRef } from 'react';

const MyInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));

function App() {
  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <MyInput ref={inputRef} placeholder="Type here..." />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//output

import { createRoot } from 'react-dom/client';
import { forwardRef, useRef } from 'react';

const MyInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));

function App() {
  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <MyInput ref={inputRef} placeholder="Type here..." />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//searchpanel with Focus input


