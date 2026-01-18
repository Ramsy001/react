//Destructuring Props - You can limit the properties a component receives by using destructuring.
import { createRoot } from 'react-dom/client'

function Car({color}) {
  return (
    <h2>My car is {color}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" year={1969} />
);
//output
//My car is red!

//note: React uses curly brackets to destructure props: {color}.

//The component receives all the properties, but uses destructuring to limit the properties inside the component.

import { createRoot } from 'react-dom/client'

function Car(props) {
  const {brand, model} = props;
  return (
    <h2>I love my {brand} {model}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" year={1969} />
);

//output
//I love my Ford Mustang!

//Destructuring ...rest - When you don't know how many properties you will receive, you can use the ...rest operator.

import { createRoot } from 'react-dom/client'

function Car({color, brand, ...rest}) {
  return (
    <h2>My {brand} {rest.model} is {color}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="red" year={1969} />
);

//output
//My Ford Mustang is red!

//Default Values - With Destructuring, you can set default values for props.

import { createRoot } from 'react-dom/client'

function Car({color = "blue", brand}) {
  return (
    <h2>My {color} {brand}!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" />
);
//output
//My blue Ford!



