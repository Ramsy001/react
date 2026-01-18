//React supports if statements, but not inside JSX.

//To be able to use conditional statements in JSX, you should put the if statements outside of the JSX, or you could use a ternary expression instead:

//Option 1:

//Write if statements outside of the JSX code:

//main.jsx

function Fruit() {
  const x = 5;
  let y = "Apple";
  if (x < 10) {
    y = "Banana";
  }

  return (
    <h1>{y}</h1>
  );
}

createRoot(document.getElementById('root')).render(
  <Fruit />
);

//output
//Banana

//Option 2:
//Use ternary expressions instead:

//main.jsx

import { createRoot } from 'react-dom/client'

function Fruit() {
  const x = 5;
  return (
    <h1>{(x) < 10 ? "Banana" : "Apple"}</h1>
  );
}

createRoot(document.getElementById('root')).render(
  <Fruit />
);
//output
//Banana

