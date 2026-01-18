//In React, you can conditionally render components.

//if Statement
//We can use the if JavaScript operator to decide which component to render.

//We'll use these two components:

function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}

//Now, we'll create another component that chooses which component to render based on a condition:

import { createRoot } from 'react-dom/client'

function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}

function Goal(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}

createRoot(document.getElementById('root')).render(
  <Goal isGoal={false} />
);

//output
//MISSED!

//Try changing the isGoal attribute to true:

import { createRoot } from 'react-dom/client'

function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}

function Goal(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}

createRoot(document.getElementById('root')).render(
  <Goal isGoal={true} />
);

//output
//Goal!

//Logical && Operator
//Another way to conditionally render a React component is by using the && operator.

//In the example below, the heading will only be rendered if the props.brand property is not empty:

//The right side of && will only be rendered if the left side is true

//main.jsx

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <>
      {props.brand && <h1>My car is a {props.brand}</h1>}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" />
);

//output
//My car is a Ford

//If props.brand evaluates to true, the expression after && will render.

//Try emptying the brand property:

import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <>
      {props.brand && <h1>My car is a {props.brand}</h1>}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//(no output)


//Ternary Operator
//Another way to conditionally render elements is by using a ternary operator.

//condition ? true : false

//We will go back to the goal example.

//Return the MadeGoal component if isGoal is true, otherwise return the MissedGoal component:

import { createRoot } from 'react-dom/client'

function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}

function Goal(props) {
  const isGoal = props.isGoal;
  return (
    <>
      { isGoal ? <MadeGoal/> : <MissedGoal/> }
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <Goal isGoal={false} />
);

//output
//MISSED!






