//The useRef Hook allows you to persist values between renders.

//It can be used to store a mutable value that does not cause a re-render when updated.

//It can be used to access a DOM element directly.

//Does Not Cause Re-renders

//If we tried to count how many times our application renders using the useState Hook, we would be caught in an infinite loop since this Hook itself causes a re-render.
//To avoid this, we can use the useRef Hook.

//Use useRef to track application renders.

//maun.jsx

import { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  return (
    <>
      <p>Type in the input field:</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h1>Render Count: {count.current}</h1>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//ouput

//Type in the input field:

//inputField 1
//Render Count: 1


//Accessing DOM Elements
//The useRef Hook is often used to access DOM elements directly.

//First, we create a ref using the useRef Hook: const inputElement = useRef();.

//Then, we attach the ref to a DOM element using the ref attribute in JSX: <input type="text" ref={inputElement} />.

//Finally, we can access the DOM element using the current property: inputElement.current.

//Use useRef to focus the input:

//main.jsx

import { useRef } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const inputElement = useRef();

  const focusInput = () => {
    inputElement.current.focus();
  };

  return (
    <>
      <input type="text" ref={inputElement} />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);


//output


// Focus Input


//Tracking State Changes

//The useRef Hook can also be used to keep track of previous state values.

//This is because we are able to persist useRef values between renders.

//Use useRef to keep track of previous state values:

import { useRef, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [inputValue, setInputValue] = useState("");
  const previousInputValue = useRef("");

  useEffect(() => {
    previousInputValue.current = inputValue;
  }, [inputValue]);

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h2>Current Value: {inputValue}</h2>
      <h2>Previous Value: {previousInputValue.current}</h2>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//ouput
//input Field: 12
//Current Value:12
//Previous Value:1



//This time we use a combination of useState, useEffect, and useRef to keep track of the previous state.

//In the useEffect, we are updating the useRef current value each time the inputValue is updated by entering text into the input field
