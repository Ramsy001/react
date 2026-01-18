//JSX stands for JavaScript XML.
//JSX allows us to write HTML in React.
//JSX makes it easier to write and add HTML in React.


//JSX allows us to write HTML elements in JavaScript and place them in the DOM without any createElement()  and/or appendChild() methods.

//JSX converts HTML tags into react elements.

//main.jsx

const myElement = <h1>I Love JSX!</h1>;

createRoot(document.getElementById('root')).render(
  myElement
);


//output
//I Love JSX!


//without jsx

const myElement = React.createElement('h1', {}, 'I do not use JSX!');

createRoot(document.getElementById('root')).render(
  myElement
);


//output
//I do not use JSX!

//JSX is an extension of the JavaScript language based on ES6, and is translated into regular JavaScript at runtime.

//EXPRESSIONS IN JSX

//With JSX you can write expressions inside curly braces { }.
//The expression can be a React variable, or property, or any other valid JavaScript expression. JSX will execute the expression and return the result:

//main.jsx
const myElement = <h1>React is {5 + 5} times better with JSX</h1>;


createRoot(document.getElementById('root')).render(
    myElement
);

//output
//React is 10 times better with JSX



//Inserting a Large Block of HTML

//Create a list with three list items:

//main.jsx
import { createRoot } from 'react-dom/client'

const myElement = (
  <ul>
    <li>Apples</li>
    <li>Bananas</li>
    <li>Cherries</li>
  </ul>
);

createRoot(document.getElementById('root')).render(
  myElement
);

//output
//Apples
//Bananas
//Cherries


//One Top Level Element
//The HTML code must be wrapped in ONE top level element.

//Wrap two paragraphs inside one DIV element:

//main.jsx

import { createRoot } from 'react-dom/client'

const myElement = (
  <div>
    <p>I am a paragraph.</p>
    <p>I am a paragraph too.</p>
  </div>
);

createRoot(document.getElementById('root')).render(
  myElement
);

//output
//I am a paragraph.

//I am a paragraph too.


//Alternatively, you can use a "fragment" to wrap multiple lines. This will prevent unnecessarily adding extra nodes to the DOM.
//A fragment looks like an empty HTML tag: <></>.

//main.jsx
import { createRoot } from 'react-dom/client'

const myElement = (
  <>
    <p>I am a paragraph.</p>
    <p>I am a paragraph too.</p>
  </>
);

createRoot(document.getElementById('root')).render(
  myElement
);

//output
//I am a paragraph.

//I am a paragraph too.


//Elements Must be Closed

//JSX follows XML rules, and therefore HTML elements must be properly closed.

//main.jsx
import { createRoot } from 'react-dom/client'

const myElement = <input type="text" />;

createRoot(document.getElementById('root')).render(
  myElement
);

//Attribute class = className

//The class attribute is a much used attribute in HTML, but since JSX is rendered as JavaScript, and the class keyword is a reserved word in JavaScript, you are not allowed to use it in JSX.

//use className instead:

import { createRoot } from 'react-dom/client'

const myElement = <h1 className="myclass">Hello World</h1>;

createRoot(document.getElementById('root')).render(
  myElement
);


//output
//Hello World


//comments in jsx

//main.jsx

import { createRoot } from 'react-dom/client'

const myElement = <h1>Hello {/* Wonderful */} World </h1>;

createRoot(document.getElementById('root')).render(
  myElement
);

//output
//Hello World


//In JSX, comments are written inside curly braces {/* comment */}.

//JSX in React Components
//React uses components to build UIs. Components are independent and reusable bits of code.
//React components are like JavaScript functions, and return HTML.
//JSX works perfect inside React components

//main.jsx
import { createRoot } from 'react-dom/client'

function Car() {
  return (
    <>
      <h2>My Car</h2>
      <p>It is a Ford Mustang.</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//My Car
//It is a Ford Mustang.


// you can do some other operations before returning the HTML:

import { createRoot } from 'react-dom/client'

function Car() {
  const brand = "Ford";
  const model = "Mustang";
  return (
    <>
      <h2>My Car</h2>
      <p>It is a {brand} {model}.</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
)
;
//output
//My Car
//It is a Ford Mustang.











