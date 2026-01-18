//There are many ways to style React with CSS, this tutorial will take a closer look at three common ways:

//Inline styling
//CSS stylesheets
//CSS Modules

//Inline Styling

//To style an element with the inline style attribute, the value must be a JavaScript object:

import { createRoot } from 'react-dom/client';

const Header = () => {
  return (
    <>
      <h1 style={{color: "red"}}>Hello Style!</h1>
      <p>Add a little style!</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Header />
);
//output
//Hello Style! (in red color)


//Note: In JSX, JavaScript expressions are written inside curly braces, and since JavaScript objects also use curly braces, the styling in the example above is written inside two sets of curly braces {{}}.

//camelCased Property Names

//Since the inline CSS is written in a JavaScript object, properties with hyphen separators, like background-color, must be written with camel case syntax:

import { createRoot } from 'react-dom/client';

const Header = () => {
  return (
    <>
      <h1 style={{backgroundColor: "lightblue"}}>Hello Style!</h1>
      <p>Add a little style!</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Header />
);
//output
//Hello Style! (with light blue background)


//JavaScript Object

//You can also create an object with styling information, and refer to it in the style attribute:

import { createRoot } from 'react-dom/client';

const Header = () => {
  const myStyle = {
    color: "white",
    backgroundColor: "DodgerBlue",
    padding: "10px",
    fontFamily: "Sans-Serif"
  };
  return (
    <>
      <h1 style={myStyle}>Hello Style!</h1>
      <p>Add a little style!</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//output
//Hello Style! (with white text, DodgerBlue background, 10px padding, Sans-Serif font)


//CSS Stylesheets

//MyStylesheet.css

body {
  background-color: #282c34;
  color: white;
  padding: 40px;
  font-family: Sans-Serif;
  text-align: center;
}

//Use the import statement to import the stylesheet:

import { createRoot } from 'react-dom/client';
import './MyStylesheet.css';

const Header = () => {
  return (
    <>
      <h1>Hello Style!</h1>
      <p>Add a little style!.</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//MyStylesheet.css

body {
  background-color: DodgerBlue;
  color: white;
  padding: 40px;
  font-family: Sans-Serif;
  text-align: center;
}


//CSS Modules

//Another way of adding styles to your application is to use CSS Modules.
//CSS Modules are convenient for components that are placed in separate files.

//my-style.module.css

.bigred {
  color: Tomato;
  padding: 40px;
  font-family: Sans-Serif;
  text-align: center;
}

//Import the stylesheet in your component:
//Use import styles to import the stylesheet:

//main.jsx

import { createRoot } from 'react-dom/client';
import styles from './my-style.module.css'; 
  
const Car = () => {
  return <h1 className={styles.bigred}>Hello Car!</h1>;
}
  
createRoot(document.getElementById('root')).render(
  <Car />
);

 
//my-style.module.css

.bigred {
  color: Tomato;
  padding: 40px;
  font-family: Sans-Serif;
  text-align: center;
}







