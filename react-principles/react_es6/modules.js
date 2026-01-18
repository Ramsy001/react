//JavaScript modules allow you to break up your code into separate files. This makes it easier to maintain and reuse code.
//ES Modules rely on the import and export statements.

//Exporting a module

//You can create named exports two ways:

//In-line individually:

//person.js

export const name = "Tobias"
export const age = 18


//Or all at once at the bottom of the file:

//person.js

const name = "Tobias"
const age = 18

export { name, age }


//Default exports

//message.js
//You can only have one default export in a file.
const message = () => {
  const name = "Tobias";
  const age = 18;
  return name + ' is ' + age + 'years old.';
};

export default message;


//Importing a module

//You can import named exports using the import statement:
//You can import modules into a file in two ways, based on if they are named exports or default exports.
//Named exports must be destructured using curly braces. Default exports do not.

//Importing named exports from the file person.js:

import { name, age } from './person.js';
console.log(name); //output: Tobias
console.log(age);  //output: 18     

//Import a default export from the file message.js:

import message from './message.js';
console.log(message()); //output: Tobias is 18 years old.




