//CSS Modules let you write CSS that is scoped locally to a specific component.

//In React, CSS Modules are CSS files where class names are scoped locally by default.
//Note: CSS Modules are not a part of the React core library, but are supported by many React build tools.

//The CSS file have to have the .module.css extension and can be used by importing it into your React file(s).


//Creating a CSS Module

//Let's create a CSS module called Button.module.css, where we style some buttons.

//Button.module.css

.mybutton {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}


//Using a CSS Module

//Import and use the CSS Module in your component:
//Create a Button component that uses the CSS Module:

//main.jsx

import { createRoot } from 'react-dom/client';
import styles from './Button.module.css';

function App() {
  return (
    <div>
      <button className={styles.mybutton}>
        My Button
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//Button.module.css

.mybutton {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

//Multiple Classes

//Button.module.css

.mybutton {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.primary {
  background-color: #007bff;
  color: white;
}

.secondary {
  background-color: #6c757d;
  color: white;
}

//main.jsx

import { createRoot } from 'react-dom/client';
import styles from './Button.module.css';

function App() {
  return (
    <div>
      <button className={`${styles.mybutton} ${styles.primary}`}>
        My Primary Button
      </button>
      <br/>
      <br/>
      <button className={`${styles.mybutton} ${styles.secondary}`}>
        My Secondary Button
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//Button.module.css

.mybutton {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.primary {
  background-color: #007bff;
  color: white;
}

.secondary {
  background-color: #6c757d;
  color: white;
}


//Composing Classes

//CSS Modules allow you to combine classes using the composes keyword:
//Which means that one class can inherit the styles of another class.

//This can be done by adding composes: mybutton to the primary and secondary classes:

//Button.module.css

.mybutton {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.primary {
  composes: mybutton;
  background-color: #007bff;
  color: white;
}

.secondary {
  composes: mybutton;
  background-color: #6c757d;
  color: white;
}

//main.jsx

import { createRoot } from 'react-dom/client';
import styles from './Button.module.css';

function App() {
  return (
    <div>
      <button className={styles.primary}>
        Primary Button
      </button>
      <br/>
      <br/>
      <button className={styles.secondary}>
        Secondary Button
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//Button.module.css

.mybutton {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.primary {
  composes: button;
  background-color: #007bff;
  color: white;
}

.secondary {
  composes: button;
  background-color: #6c757d;
  color: white;
}


//Global Classes

//When using CSS Modules, the classes in the .module.css file can only be used in the component that imports them. This is done by prefixing the class name with a hash of the file name and a unique identifier. It is safe to use the same class name in different files, as the names will be unique.
//You can do this with the :global syntax:

//BlueHeader.module.css

:global(.myheader) {
  padding: 10px 20px;
  font-size: 50px;
  color: white;
  background-color: dodgerblue;
}

//The :global wrapper makes the class available for everyone.
//It is simply called .myheader and not prefixed and added a unique identifier like _myheader_q1obu_1


//main.jsx
import { createRoot } from 'react-dom/client';
import styles from './BlueHeader.module.css';

function App() {
  return (
    <div>
      <h1 className="myheader">
        My Header
      </h1>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//BlueHeader.module.css

:global(.myheader) {
  padding: 10px 20px;
  font-size: 50px;
  color: white;
  background-color: dodgerblue;
}


//Combine Global and Local Classes

//MyStyles.module.css

:global(.myheader) {
  padding: 10px 20px;
  font-size: 50px;
  color: white;
  background-color: dodgerblue;
}

.myparagraph {
  font-size: 20px;
  color: white;
  background-color: purple;
}

//main.jsx

import { createRoot } from 'react-dom/client';
import styles from './MyStyles.module.css';

function App() {
  return (
    <div>
      <h1 className="myheader">
        My Header
      </h1>
      <p className={styles.myparagraph}>
        My Paragraph
      </p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//MyStyles.module.css

:global(.myheader) {
  padding: 10px 20px;
  font-size: 50px;
  color: white;
  background-color: dodgerblue;
}

.myparagraph {
  font-size: 20px;
  color: white;
  background-color: purple;
}

