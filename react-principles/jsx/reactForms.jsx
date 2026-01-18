//Just like in HTML, React uses forms to allow users to interact with the web page

//Adding Forms in React
//You add a form with React like any other element:

import { createRoot } from 'react-dom/client'

function MyForm() {
  return (
    <form>
      <label>Enter your name:
        <input type="text" />
      </label>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <MyForm />
);

//output
//Enter your name:
//[__________]


//HTML Forms vs. React Forms
//In React, form elements like <input>, <textarea>, and <select> work a bit differently from traditional HTML.
//In HTML, form elements maintain their own state and update it based on user input.
//For example, an <input type="text"> field keeps track of its own value in the HTML DOM.
//In React, the value of the form element is kept in the component's state property and updated only with the setState() function.

//controlled Components

//We can use the useState Hook to keep track of each input value and provide a "single source of truth" for the entire application.

//Use the useState Hook to manage the input:

import { createRoot } from 'react-dom/client'
import { useState } from 'react'

function MyForm() {
  const [name, setName] = useState("");

  return (
    <form>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <MyForm />
);

//output
//Enter your name:
//[__________]
//Current value: [whatever you type in the input field]


//Example Explained:
1. Import the useState Hook from React:

//import { useState } from 'react';

//2. Declare a state variable to hold the input's value and a function to update it:

const [name, setName] = useState("");

//3. Create a function to handle the change event:

 function handleChange(e) {
  setName(e.target.value);
}

//4. Set the value of the input field to the state variable and the onChange attribute to handle the change event:

<input
  type="text" 
  value={name}
  onChange={handleChange}
/>

//5. Display the current value to show that the value is being updated:
<p>Current value: {name}</p>


//Initial Values
//To add an initial value to the input field in the example above, add a value to the useState object:

import { createRoot } from 'react-dom/client'
import { useState } from 'react'

function MyForm() {
  const [name, setName] = useState("John");

  return (
    <form>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <MyForm />
);

//output
//Enter your name:
//[John________]
//Current value: John


