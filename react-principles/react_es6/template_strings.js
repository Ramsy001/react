//Template strings are a way to create strings in JavaScript that allow you to embed expressions and multi-line strings.
//Template strings allow you to write strings that span multiple lines and include embedded expressions:

//before

const name = "John";
const age = 30;
const message = "Hello, " + name + "!\n" + 
"You are " + age + " years old.";

//with Template Strings



const name = "John";
const age = 30;
const message = `Hello, ${name}!
You are ${age} years old.`;

console.log(message);
//output:
//Hello, John!
//You are 30 years old.


//Template strings use backticks (`) instead of quotes and can include:

//Multiple lines without \n
//Expressions inside ${}
//Quotes without escaping

//Multi-line strings

const multiLine = `This is a string
that spans multiple lines.`;
console.log(multiLine);
//output:
//This is a string
//that spans multiple lines.
//Expressions
const a = 5;
const b = 10;
const sumMessage = `The sum of ${a} and ${b} is ${a + b}.`;
console.log(sumMessage);
//output:
//The sum of 5 and 10 is 15.
//Quotes without escaping   
const quote = `He said, "It's a beautiful day!"`;
console.log(quote);
//output:
//He said, "It's a beautiful day!"
//Template strings are especially useful in React for creating dynamic content, such as rendering variables and expressions within JSX.
import { createRoot } from 'react-  dom/client'

function UserCard({ name, age }) { 
    return (
        <div>
            <h2>{`Name: ${name}`}</h2>
            <h3>{`Age: ${age}`}</h3>
        </div>
    );
}
createRoot(document.getElementById('root')).render(
    <UserCard name="Alice" age={28} />
);
//output
//Name: Alice
//Age: 28
//Template strings enhance readability and maintainability when working with dynamic content in React applications.


import { createRoot } from 'react-dom/client'
function UserProfile() {
    const [user, setUser] = useState({});               
    useEffect(() => {
        fetch('https://api.example.com/user/1')
            .then(response => response.json())
            <h2>{`Name: ${user.name}`}</h2>
            <h3>{`Email: ${user.email}`}</h3>
        </div>
    );
}          
createRoot(document.getElementById('root')).render(
    <UserProfile />
);
//output
//Name: (fetched name)
//Email: (fetched email)


import { createRoot } from 'react-dom/client'
function App() {
    const item = {
        id: 1,
        title: 'Laptop',
        price: 999.99   
    };
    return (
        <div>
            <h2>{`Item: ${item.title}`}</h2>
            <h3>{`Price: $${item.price}`}</h3>
        </div>
    );

}
createRoot(document.getElementById('root')).render(
    <App />
);
//output
//Item: Laptop
//Price: $999.99
//Template strings make it easy to create dynamic and readable content in React components.



import { createRoot } from 'react-dom/client'
function App() {
    const user = {
        firstName: 'Emily',
        lastName: 'Smith'
    };
    return (
        <div>
            <h2>{`Full Name: ${user.firstName} ${user.lastName}`}</h2>
        </div>
    );
}
createRoot(document.getElementById('root')).render(
    <App />

);

//output
//Full Name: Emily Smith

