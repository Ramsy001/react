//Props Children - The special props property children can be used to pass components as data to other components, just like any other prop.
//From the Parent component, send the content between the opening and closing tags of the Son and Daughter components:

//main.jsx

import { createRoot } from 'react-dom/client'

function Son(props) {
  return (
    <div style={{background: 'lightgreen'}}>
      <h2>Son</h2>
      <div>{props.children}</div>
    </div>
  );
}

function Daughter(props) {
  const {brand, model} = props;
  return (
    <div style={{background: 'lightblue'}}>
      <h2>Daughter</h2>
      <div>{props.children}</div>
    </div>
  );
}

function Parent() {
  return (
    <div>
      <h1>My two Children</h1>
      <Son>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Son component
        </p>
      </Son>
      <Daughter>
        <p>
          This was written in the Parent component,
          but displayed as a part of the Daughter component
        </p>
      </Daughter>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <Parent />
);

//output
//My two Children
//Son
//This was written in the Parent component,
//but displayed as a part of the Son component
//Daughter
//This was written in the Parent component,
//but displayed as a part of the Daughter component


