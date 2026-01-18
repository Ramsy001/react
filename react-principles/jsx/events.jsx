//react  has the same events as HTML: click, change, mouseover etc.
//React events are written in camelCase syntax:

//onClick instead of onclick.
//React event handlers are written inside curly braces:
//onClick={shoot}  instead of onclick="shoot()".

<button onClick={shoot}>Take the Shot!</button>

//Put the shoot function inside the Football component

//main.jsx

import { createRoot } from 'react-dom/client'

function Football() {
  const shoot = () => {
    alert("Great Shot!");
  }

  return (
    <button onClick={shoot}>Take the shot!</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Football />
);

//output
//(On clicking the button, an alert pops up with "Great Shot!")


//Passing Arguments to Event Handlers
//To pass an argument to an event handler, use an arrow function.

//main.jsx

import { createRoot } from 'react-dom/client'

function Football() {
  const shoot = (a) => {
    alert(a);
  }

  return (
    <button onClick={() => shoot("Goal!")}>Take the shot!</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Football />
);

//output
//(On clicking the button, an alert pops up with "Goal!")



//React Event Object
//Event handlers have access to the React event that triggered the function.
//In our example the event is the "click" event.

//main.jsx

import { createRoot } from 'react-dom/client'

function Football() {
  const shoot = (a, b) => {
    alert(b.type);
    /*
    'b' represents the React event that triggered the function,
    in this case the 'click' event
    */
  }

  return (
    <button onClick={(event) => shoot("Goal!", event)}>Take the shot!</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Football />
)
;

//output
//(On clicking the button, an alert pops up with "click")




