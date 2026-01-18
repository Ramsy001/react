//Create a Class Component - When creating a React component, the component's name must start with an upper case letter.
//The component also requires a render() method, this method returns HTML.

class Car extends React.Component {
  render() {
    return <h2>Hi, I am a Car!</h2>;
  }
}

//Display the Car component in the "root" element:

//main.jsx

import React from 'react';
import { createRoot } from 'react-dom/client'

class Car extends React.Component {
  render() {
    return <h2>Hi, I am a Car!</h2>;
  }
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//Hi, I am a Car!

//Component Constructor

//If there is a constructor() function in your component, this function will be called when the component gets initiated.
//In React, component properties should be kept in an object called state.
//The constructor function is also where you honor the inheritance of the parent component by including the super() statement

//class Car extends React.Component {
  constructor() {
    super();
    this.state = {color: "red"};
  }
  render() {
    return <h2>I am a Car!</h2>;
  }
}

//Use the color property in the render function:
import React from 'react';
import { createRoot } from 'react-dom/client'

class Car extends React.Component {
  constructor() {
    super();
    this.state = {color: "red"};
  }
  render() {
    return <h2>I am a {this.state.color} Car!</h2>;
  }
}

createRoot(document.getElementById('root')).render(
  <Car />
);

//output
//I am a red Car!

//Another way of handling component properties is by using props.
//Props are like function arguments, and you send them into the component as attributes.

//Use an attribute to pass a color to the Car component, and use it in the render function:

//main.jsx

import React from 'react';
import { createRoot } from 'react-dom/client'

class Car extends React.Component {
  render() {
    return <h2>I am a {this.props.color} Car!</h2>;
  }
}

createRoot(document.getElementById('root')).render(
  <Car color="red"/>
);

//output
//I am a red Car!

//Props in the Constructor
//If your component has a constructor function, the props should always be passed to the constructor and also to the React.Component via the super() method.

import React from 'react';
import { createRoot } from 'react-dom/client'

class Car extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return <h2>I am a {this.props.model}!</h2>;
  }
}

createRoot(document.getElementById('root')).render(
  <Car model="Mustang"/>
);

//output
//I am a Mustang!


//Components in Components - 

import React from 'react';
import { createRoot } from 'react-dom/client'

class Car extends React.Component {
  render() {
    return <h2>I am a Car!</h2>;
  }
}

class Garage extends React.Component {
  render() {
    return (
      <div>
      <h1>Who lives in my Garage?</h1>
      <Car />
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Garage />
);

//output
//Who lives in my Garage?
//I am a Car!


//Components in Files

//React is all about re-using code, and it can be smart to insert some of your components in separate files.
//To do that, create a new file with a .jsx file extension and put the code inside it:
//note:file must start by importing React (as before), and it has to end with the statement export default Car;.

//Vehicle.jsx:

import React from 'react';

class Car extends React.Component {
  render() {
    return <h2>Hi, I am a Car!</h2>;
  }
}

export default Car;

//To be able to use the Car component, you have to import the Vehicle.jsx file in your application.

//main.jsx

import { createRoot } from 'react-dom/client'
import Car from './Vehicle.jsx';

createRoot(document.getElementById('root')).render(
  <Car />
);

//Make sure to check out the Vehicle.jsx file.

//output
//Hi, I am a Car!

//React Class Component State

//React Class components have a built-in state object.
//The state object is where you store property values that belongs to the component.

//Creating the state Object
//The state object is initialized in the constructor:

class Car extends React.Component {
  constructor(props) {
    super(props);
  this.state = {brand: "Ford"};
  }
  render() {
    return (
      <div>
        <h1>My Car</h1>
      </div>
    );
  }
}

//Specify all the properties your component need:

class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }
  render() {
    return (
      <div>
        <h1>My Car</h1>
      </div>
    );
  }
}

//Using the state Object - Refer to the state object anywhere in the component by using the this.state.propertyname syntax:

import React from 'react';
import ReactDOM from 'react-dom/client';

class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }
  render() {
    return (
      <div>
        <h1>My {this.state.brand}</h1>
        <p>
          It is a {this.state.color}
          {this.state.model}
          from {this.state.year}.
        </p>
      </div>
    );
  }
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<Car />);

//output
//My Ford
//It is a red Mustang from 1964.

//Changing the state Object
//To change a value in the state object, use the this.setState() method.

//Add a button with an onClick event that will change the color property:

//main.jsx

import { createRoot } from 'react-dom/client'
import React from 'react';

class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }
  changeColor = () => {
    this.setState({color: "blue"});
  }
  render() {
    return (
      <div>
        <h1>My {this.state.brand}</h1>
        <p>
          It is a {this.state.color}
          {this.state.model}
          from {this.state.year}.
        </p>
        <button
          type="button"
          onClick={this.changeColor}
        >Change color</button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Car />
)
    
;
//output
//My Ford
//It is a red Mustang from 1964.
//(When the button is clicked, the color changes to blue)

//Lifecycle of Components

//Each component in React has a lifecycle which you can monitor and manipulate during its three main phases
//The three phases are: Mounting, Updating, and Unmounting.

//Mounting - Mounting means putting elements into the DOM.
//React has four built-in methods that gets called, in this order, when mounting a component:

//constructor()
//getDerivedStateFromProps()
//render()
//componentDidMount()

//The render() method is required and will always be called, the others are optional and will be called if you define them.

//constructor

//The constructor() method is called before anything else, when the component is initiated, and it is the natural place to set up the initial state and other initial values.
//The constructor() method is called with the props, as arguments, and you should always start by calling the super(props) before anything else, this will initiate the parent's constructor method and allows the component to inherit methods from its parent (React.Component).

//The constructor method is called, by React, every time you make a component:
import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
)

;
//output
//My Favorite Color is red

//The getDerivedStateFromProps Method
//The getDerivedStateFromProps() method is called right before rendering the element(s) in the DOM.
//This is the first method called in the mounting phase.
//It should return an object to update the state, or null to update nothing.

//The getDerivedStateFromProps method is called right before the render method:

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  static getDerivedStateFromProps(props, state) {
    return {favoritecolor: props.favcol };
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header favcol="yellow"/>
);

//output
//My Favorite Color is yellow

//render
//The render() method is required, and is the method that actually outputs the HTML to the DOM.

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  render() {
    return (
      <h1>This is the content of the Header component</h1>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//output
//This is the content of the Header component

//The componentDidMount Method
//The componentDidMount() method is called after the component is rendered.
//This is a good place to set up any subscriptions, or to fetch data from an API.

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({favoritecolor: "yellow"})
    }, 1000)
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//output
//My Favorite Color is red
//(After 1 second)


//updating

//Updating means that the component is being re-rendered to the DOM.
//React has five built-in methods that gets called, in this order, when a component is updated:

//getDerivedStateFromProps()
//shouldComponentUpdate()
//render()
//getSnapshotBeforeUpdate()
//componentDidUpdate()

//The render() method is required and will always be called, the others are optional and will be called if you define them.

//getDerivedStateFromProps
//The getDerivedStateFromProps() method is called right before rendering the element(s) in the DOM.
//This is the first method called in the updating phase.
//It should return an object to update the state, or null to update nothing.
//The getDerivedStateFromProps method is called right before the render method:

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  static getDerivedStateFromProps(props, state) {
    return {favoritecolor: props.favcol };
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
      <button type="button" onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header favcol="yellow" />
);
//output
//My Favorite Color is yellow
//(When the button is clicked, the color changes to blue)

//shouldComponentUpdate
//The shouldComponentUpdate() method is called right before the rendering process starts.
//This method is not called for the initial render or when forceUpdate() is used.
//The shouldComponentUpdate() method allows you to control whether a component should re-render or not.
//By default, it returns true. If it returns false, the component will not re-render.

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  shouldComponentUpdate() {
    return false;
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
      <button type="button" onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//output
//My Favorite Color is red
//(When the button is clicked, nothing happens)

//this time the shouldComponentUpdate() method returns true instead:

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  shouldComponentUpdate() {
    return true;
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
      <button type="button" onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//output
//My Favorite Color is red
//(When the button is clicked, the color changes to blue)

//render
//The render() method is required, and is the method that actually outputs the HTML to the DOM.
//The render() method is of course called when a component gets updated, it has to re-render the HTML to the DOM, with the new changes.

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
      <button type="button" onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
);

//output
//My Favorite Color is red
//(When the button is clicked, the color changes to blue)

//getSnapshotBeforeUpdate

//In the getSnapshotBeforeUpdate() method you have access to the props and state before the update, meaning that even after the update, you can check what the values were before the update.
//If the getSnapshotBeforeUpdate() method is present, you should also include the componentDidUpdate() method, otherwise you will get an error.
//Use the getSnapshotBeforeUpdate() method to find out what the state object looked like before the update:

import { createRoot } from 'react-dom/client'
import React from 'react';

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({favoritecolor: "yellow"})
    }, 1000)
  }
  getSnapshotBeforeUpdate(prevProps, prevState) {
    document.getElementById("div1").innerHTML =
    "Before the update, the favorite was " + prevState.favoritecolor;
  }
  componentDidUpdate() {
    document.getElementById("div2").innerHTML =
    "The updated favorite is " + this.state.favoritecolor;
  }
  render() {
    return (
      <div>
        <h1>My Favorite Color is {this.state.favoritecolor}</h1>
        <div id="div1"></div>
        <div id="div2"></div>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Header />
);





















