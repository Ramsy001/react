//JSX allows you to insert attributes into HTML elements, but there are a few important differences.
//class = className
//The class attribute is a much used attribute in HTML, but since JSX is rendered as JavaScript, and the class keyword is a reserved word in JavaScript, you are not allowed to use it in JSX.

//main.jsx

import { createRoot } from 'react-dom/client'



function Car() {
  return (
    <h1 className="myclass">Hello World</h1>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//Hello World


//Expressions as Attributes

import { createRoot } from 'react-dom/client'



function Car() {
  const x = "myclass";
  return (
    <h1 className={x}>Hello World</h1>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//Hello World

//camelCase Event Attributes
//Event attributes in JSX are written in camelCase.
import { createRoot } from 'react-dom/client'

function Car() {
  const myfunc = () => {
    alert('Hello World');
  };
  return (
    <button onClick={myfunc}>Click me</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//(On clicking the button, an alert pops up with "Hello World")

//Boolean Attributes - If you pass no value for an attribute, JSX treats it as true. To pass false, you must specify it as an expression.

//Boolean true in JSX, this will make the button disabled:

import { createRoot } from 'react-dom/client'

function Car() {
  const myfunc = () => {
    alert('Hello World');
  };
  return (
    <button onClick={myfunc} disabled>Click me</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);
//output
//(The button is disabled and cannot be clicked)

//False in JSX, this will NOT make the button disabled:

import { createRoot } from 'react-dom/client'

function Car() {
  const myfunc = () => {
    alert('Hello World');
  };
  return (
    <button onClick={myfunc} disabled={false}>Click me</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//(The button is enabled and can be clicked)
//(On clicking the button, an alert pops up with "Hello World")

//The style Attribute - The style attribute in JSX only accepts a JavaScript object with camelCased CSS property names, rather than a CSS string (as in HTML).

import { createRoot } from 'react-dom/client'

function Car() {
  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };

  return (
    <>
      <h1 style={mystyles}>My car</h1>
    </>
  );
}
createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//My car (in red, 20px font size, light yellow background)



