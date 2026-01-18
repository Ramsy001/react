//The JavaScript spread operator (...) allows us to quickly copy all or part of an existing array or object into another array or object.
const numbersOne = [1, 2, 3];
const numbersTwo = [4, 5, 6];
const numbersCombined = [...numbersOne, ...numbersTwo];

//output
//1,2,3,4,5,6

//The spread operator is often used in combination with destructuring.

const numbers = [1, 2, 3, 4, 5, 6];

const [one, two, ...rest] = numbers;

//output
//one = 1
//two = 2
//rest = [3, 4, 5, 6]


//We can use the spread operator with objects too

const car = {
  brand: 'Ford',
  model: 'Mustang',
  color: 'red'
}

const car_more = {
  type: 'car',
  year: 2021, 
  color: 'yellow'
}

const mycar = {...car, ...car_more}

//output
//mycar = {type: "car", year: 2021, brand: "Ford", model: "Mustang", color: "yellow"}
//Note that the color property in car_more overwrites the color property in car.

//In React, the spread operator is commonly used for props and state management.

//Spread operator with props
function Car(props) {
  return (
    <div>
      <h2>{props.brand}</h2>
      <h3>{props.model}</h3>
      <h4>{props.color}</h4>
    </div>
  );
}
const carProps = {
    brand: 'Ford',
    model: 'Mustang',
    color: 'red'
};
function App() {
  return <Car {...carProps} />;
}
//output
//Ford
//Mustang
//red
//Spread operator with state
import { createRoot, useState } from 'react-dom/client' 
function App() {
    const [car, setCar] = useState({
        brand: 'Ford',
        model: 'Mustang',
        color: 'red'
    });     
    const updateColor = () => {
        setCar(prevCar => {
            return { ...prevCar, color: 'blue' }
        }

    );
    }
    return (
        <div>
            <h2>{car.brand}</h2>

            <h3>{car.model}</h3>
            <h4>{car.color}</h4>
            <button onClick={updateColor}>Change color</button>
        </div>
    );
}   
createRoot(document.getElementById('root')).render(
    <App />
);
//output
//Ford
//Mustang
//red
//(After clicking the button)
//Ford
//Mustang
//blue



//The spread operator is a powerful feature in JavaScript and React that simplifies the process of copying and merging arrays and objects, making code more readable and maintainable.