//map method creates a new array populated with the results of calling a provided function on every element in the calling array.

const numbers = [1, 2, 3, 4];
const doubled = numbers.map((number) => number * 2);
console.log(doubled); // [2, 4, 6, 8]

//map in react
const fruitlist = ['apple', 'banana', 'cherry'];

function MyList() {
  return (
    <ul>
      {fruitlist.map(fruit => 
        <li key={fruit}>{fruit}</li>
      )}
    </ul>
  );
}
//output

//apple
//banana
//cherry

//map() with Objects

const users = [
  { id: 1, name: 'John', age: 30 },
  { id: 2, name: 'Jane', age: 25 },
  { id: 3, name: 'Bob', age: 35 }
];

function UserList() {
  return (
    <ul>
      {users.map(user => 
        <li key={user.id}>
          {user.name} is {user.age} years old
        </li>
      )}
    </ul>
  );
}
//output
//John is 30 years old
//Jane is 25 years old
//Bob is 35 years old   

//map() Parameters

const fruitlist = ['apple', 'banana', 'cherry'];

function App() {
  return (
    <ul>
      {fruitlist.map((fruit, index, array) => {
        return (
          <li key={fruit}>
            Number: {fruit}, Index: {index}, Array: {array}
          </li>
        );
      })}
    </ul>
  );
}

//output
//Number: apple, Index: 0, Array: apple,banana,cherry
//Number: banana, Index: 1, Array: apple,banana,cherry
//Number: cherry, Index: 2, Array: apple,banana,cherry

