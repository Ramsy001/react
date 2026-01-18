//You can insert any valid JavaScript expression inside JSX by wrapping it in curly braces { }.
//React will evaluate the expression and render the result in the DOM.

//Execute the expression 218 * 1.36:

//main.jsx
import { createRoot } from 'react-dom/client'

function Car() {
  return (
    <>
      <h1>My car</h1>
      <p>It has {218 * 1.36} horsepower</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//My car
//It has 296.48 horsepower  

//variables - Variables are also valid expressions. Insert variables in JSX by wrapping it in curly braces { }.

import { createRoot } from 'react-dom/client'

function Car() {
  const hp = 218 * 1.36;
  return (
    <>
      <h1>My car</h1>
      <p>It has {hp} horsepower</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//My car
//It has 296.48 horsepower


//Function Calls - Function calls are valid expressions. Insert function calls in JSX by wrapping it in curly braces { }.
function kwtohp(kw) {
  return kw * 1.36;
}

function Car() {
  return (
    <>
      <h1>My car</h1>
      <p>It has {kwtohp(218)} horsepower</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);
//output
//My car
//It has 296.48 horsepower

//Object Properties - Access object properties within JSX:

import { createRoot } from 'react-dom/client'

function Car() {
  const myobj = {
    name: "Fiat",
    model: "500",
    color: "white"
  };
  return (
    <>
      <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//My car is a white Fiat 500










