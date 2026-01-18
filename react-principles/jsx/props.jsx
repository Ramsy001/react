//Props are arguments passed into React components.
//Props are passed to components via HTML attributes.

//props stands for properties.

//React Props

//React Props are like function arguments in JavaScript and attributes in HTML.
//To send props into a component, use the same syntax as HTML attributes:

//Add a brand attribute to the Car element:

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" />
);

//output
//Ford

//The component receives the argument as a props object:

//main.jsx

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>I am a {props.brand}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" />
);

//output
//I am a Ford!

//The name of the object is props, but you can call it anything you want.

//main.jsx

import { createRoot } from 'react-dom/client'

function Car(myobj) {
  return (
    <h2>I am a {myobj.brand}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" />
);
//output
//I am a Ford!

//Pass Multiple Properties

//Send multiple properties to the Car component:

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" />
);

//output
//Ford
//Mustang
//red

//Use the property values in the Car component:

//main.jsx

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>I am a {props.color} {props.brand} {props.model}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" />
);

//output
//I am a red Ford Mustang!

//Different Data Types

//React props can be of any data type, including variables, numbers, strings, objects, arrays, and more.
//Numbers has to be sent inside curly brackets to be treated as numbers:

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>The car is from {props.year}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car year={1969} />
);

//output
//The car is from 1969!

//Object Props - The component treats objects like objects, and you can use the dot notation to access the properties.

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <>
      <h2>My {props.carinfo.name} {props.carinfo.model}!</h2>
      <p>It is {props.carinfo.color} and it is from {props.carinfo.year}!</p>
    </>
  );
}

const carInfo = {
  name: "Ford",
  model: "Mustang",
  color: "red",
  year: 1969
};

createRoot(document.getElementById('root')).render(
  <Car carinfo={carInfo} />
);

//output
//My Ford Mustang!
//It is red and it is from 1969!

//Array Props - Array props can be accessed using the indexes.

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>My car is a {props.carinfo[0]} {props.carinfo[1]}!</h2>
  );
}

const carInfo = ["Ford", "Mustang"];

createRoot(document.getElementById('root')).render(
  <Car carinfo={carInfo} />
);

//output
//My car is a Ford Mustang!


//Pass Props from Component to Component - Attributes are also how you pass data from one component to another, as parameters.

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>I am a {props.brand}!</h2>
  );
}

function Garage() {
  return (
    <>
      <h1>Who lives in my garage?</h1>
      <Car brand="Ford" />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Garage />
);







