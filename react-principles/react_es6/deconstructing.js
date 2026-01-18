//Destructuring is a JavaScript feature that allows you to extract values from objects or arrays into distinct variables. In React, it's commonly used with props, hooks, and state management.

//before destructuring
const vehicles = ['mustang', 'f-150', 'expedition'];

// old way
const car = vehicles[0];
const truck = vehicles[1];
const suv = vehicles[2];

//You can now access each variable separately:
document.getElementById('demo').innerHTML = truck;

//after destructuring

const vehicles = ['mustang', 'f-150', 'expedition'];

const [car, truck, suv] = vehicles;

//You can now access each variable separately:
document.getElementById('demo').innerHTML = truck;


//Destructuring is particularly useful in React for working with props, hooks, and API responses. It helps make your code more concise and easier to read.

//Props Destructuring

import { createRoot } from 'react-dom/client'

function Greeting({ name, age }) {
  return <h1>Hello, {name}! You are {age} years old.</h1>;
}
  
createRoot(document.getElementById('root')).render(
  <Greeting name="John" age={25} />
);

//output
//Hello, John! You are 25 years old.

//useState Destructuring

import { createRoot, useState } from 'react-dom/client'

function Counter() {
  // Destructuring the array returned by useState
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

createRoot(document.getElementById('root')).render(
  <Counter />
);

//output
//Count: 0 (increments on click)    

//API Response Destructuring

import { createRoot, useEffect, useState } from 'react-dom/client'          
function UserProfile() {
    const [user, setUser] = useState({});

    useEffect(() => {
        fetch('https://api.example.com/user/1')

            .then(response => response.json())
            .then(data => {
                // Destructuring the API response                           
                const { name, email } = data;
                setUser({ name, email });
            });
    }, []);

    return (
        <div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
        </div>
    );
}   
createRoot(document.getElementById('root')).render(
    <UserProfile />
);
//output
//John Doe

