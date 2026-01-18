//The React useState Hook allows us to track state in a function component.
//State generally refers to data or properties that need to be tracking in an application.

//Import useState

//To use the useState Hook, we first need to import it into our component.

//At the top of your component, import the useState Hook.

import { useState } from "react";

//Notice that we are destructuring useState from react as it is a named export.

//Initialize useState

//We initialize our state by calling useState in our function component.

//useState accepts an initial state and returns two values:

//The current state.
//A function that updates the state.

//Initialize state at the top of the function component.

import { useState } from "react";

function FavoriteColor() {
  const [color, setColor] = useState("red");
}

//The first value, color, is our current state.
//
//The second value, setColor, is the function that is used to update our state.

//These names are variables that can be named anything you would like.

//Lastly, we set the initial state to "red": useState("red")


//Read State
//Use the state variable in the rendered component

//main.jsx

import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function FavoriteColor() {
  const [color, setColor] = useState("red");

  return <h1>My favorite color is {color}!</h1>
}

createRoot(document.getElementById('root')).render(
  <FavoriteColor />
);

//output

//My favorite color is red!


//Update State
//To update our state, we use our state updater function

//Use the state updater function to update the state:

<button
  type="button"
  onClick={() => setColor("blue")}
>Blue</button>

//We should never directly update state. Ex: color = "blue" is not allowed.

//Use a button to update the state:

//main.jsx

import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function FavoriteColor() {
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>My favorite color is {color}!</h1>
      <button
        type="button"
        onClick={() => setColor("blue")}
      >Blue</button>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <FavoriteColor />
);

//output

//My favorite color is blue!
//button with Text Blue 


//What Can State Hold?
//The useState Hook can be used to keep track of strings, numbers, booleans, arrays, objects, and any combination of these!

//main.jsx

import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function MyCar() {
  const [brand, setBrand] = useState("Ford");
  const [model, setModel] = useState("Mustang");
  const [year, setYear] = useState("1964");
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>My {brand}</h1>
      <p>
        It is a {color} {model} from {year}.
      </p>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <MyCar />
);

//output

//My Ford
//It is a red Mustang from 1964.

//Or, we can just use one state and include an object instead!

import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function MyCar() {
  const [car, setCar] = useState({
    brand: "Ford",
    model: "Mustang",
    year: "1964",
    color: "red"
  });

  return (
    <>
      <h1>My {car.brand}</h1>
      <p>
        It is a {car.color} {car.model} from {car.year}.
      </p>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <MyCar />
);

//output

//My Ford
//It is a red Mustang from 1964.


//Updating Objects and Arrays in State

//When state is updated, the entire state gets overwritten.

//What if we only want to update the color of our car?

//If we only called setCar({color: "blue"}), this would remove the brand, model, and year from our state.

//Use the JavaScript spread operator to update only the color of the car:

//main.jsx

import { useState } from 'react';
import { createRoot } from 'react-dom/client';

function MyCar() {
  const [car, setCar] = useState({
    brand: "Ford",
    model: "Mustang",
    year: "1964",
    color: "red"
  });

  const updateColor = () => {
    setCar(previousState => {
      return { ...previousState, color: "blue" }
    });
  }

  return (
    <>
      <h1>My {car.brand}</h1>
      <p>
        It is a {car.color} {car.model} from {car.year}.
      </p>
      <button
        type="button"
        onClick={updateColor}
      >Blue</button>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <MyCar />
);

//output

//My favorite color is red!
//Button with a Blue Text

//Because we need the current value of state, we pass a function into our setCar function. This function receives the previous value.

//We then return an object, spreading the previousState and overwriting only the color.



