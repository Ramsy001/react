//React Components - Components are independent and reusable bits of code. They serve the same purpose as JavaScript functions, but work in isolation and return HTML.

//Components come in two types, Class components and Function components, in this tutorial we will concentrate on Function components.

//Create a Function component called Car

function Car() {
  return (
    <h2>Hi, I am a Car!</h2>
  );
}

//Rendering a Component
//Now your React application has a component called Car, which returns an <h2> element.
//To use this component in your application, refer to it like this: <Car />
//Display the Car component in the "root" element:
//main.jsx

import { createRoot } from 'react-dom/client'

function Car() {
  return (
    <h2>Hi, I am a Car!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);
//output
//Hi, I am a Car!

//Props - Arguments can be passed into a component as props, which stands for properties.
//You send the arguments into the component as HTML attributes.

//Use an attribute to pass a color to the Car component, and use it in the render function:

//main.jsx

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>I am a {props.color} Car!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car color="red"/>
);
//output
//I am a red Car!

//components in components
//We can refer to components inside other components:

import { createRoot } from 'react-dom/client'

function Car() {
  return (
    <h2>I am a Car!</h2>
  );
}

function Garage() {
  return (
    <>
      <h1>Who lives in my Garage?</h1>
      <Car />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Garage />
);

//output
//Who lives in my Garage?
//I am a Car!

//Rendering a Component Twice


import { createRoot } from 'react-dom/client'

function Car() {
  return (
    <h2>I am a Car!</h2>
  );
}

function Garage() {
  return (
    <>
      <h1>Who lives in my Garage?</h1>
      <Car />
      <Car />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Garage />
);

//output
//Who lives in my Garage?
//I am a Car!
//I am a Car!

//components in files
//React is all about re-using code, and it can be a good idea to split your components into separate files.
//create a new file in the src folder with a .jsx file extension and put the code inside it:

//vehicle.jsx

function Car() {
  return (
    <h2>Hi, I am a Car!</h2>
  );
}

export default Car;

//To be able to use the Car component, you have to import the Vehicle.jsx file in your application.

//main.jsx

import { createRoot } from 'react-dom/client'
import Car from './Vehicle.jsx';

createRoot(document.getElementById('root')).render(
  <Car />
);

//Make sure to check out the Vehicle.js file.

//output
//Hi, I am a Car!










