//React Suspense lets you display an alternative HTML while waiting for code or data to load.
//The alternative HTML can be a component, text, or any valid content.

//What is Suspense?
//Suspense is a React feature that lets your components display an alternative HTML while waiting for code or data to load.

//Using Suspense
//If a component takes time to load, you can use a Suspense component, and it will display the fallback content while the component is loading

//The Fruits component takes two seconds to load, so we wrap it in a Suspense component to display a loading message while it is loading.

import { createRoot } from 'react-dom/client';
import { Suspense } from 'react';
import MyFruits from './Fruits';
//Click the "Fruits.jsx" tab to check out the Fruits.jsx file

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <MyFruits />
      </Suspense>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//output
//Loading...
//(After two seconds)
//Apple
//Banana
//Cherry

//Fruits.jsx
function MyFruits() {
  const fruits = fruitResource.read();
  return (
    <>
      <h2>My Favorite Fruits</h2>          
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </>
  );
}

export default MyFruits;

                    
//Using Suspense with lazy Loading
//Another common use of the Suspense component is when importing components with lazy loading:

//with lazy loading, the component is only loaded when it is needed, which can improve performance.
//This example is too fast to see the loading message:

import { createRoot } from 'react-dom/client';
import { Suspense } from 'react';
import Cars from './Cars';
// Click the "cars.jsx" tab to see the content of the "Cars.jsx" file

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Cars />
      </Suspense>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);
//output
//Loading...
//(After a short moment)
//Ford
//BMW
//Audi


//Cars.jsx
function MyCars() {
  const cars = ['Volvo', 'BMW', 'Ford'];
  return (
    <>
      <h2>My Favorite Cars</h2>          
      <ul>
        {cars.map((car, index) => (
          <li key={index}>{car}</li>
        ))}
      </ul>
    </>
  );
}

export default MyCars;

//Same example as above, but using lazy loading:
import { createRoot } from 'react-dom/client';
import { Suspense, lazy } from 'react';

const Cars = lazy(() => import('./Cars'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Cars />
      </Suspense>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//output
//Loading...
//(After a short moment)
//Volvo
//BMW
//Ford

//Cars.jsx

function MyCars() {
  const cars = ['Volvo', 'BMW', 'Ford'];
  return (
    <>
      <h2>My Favorite Cars</h2>          
      <ul>
        {cars.map((car, index) => (
          <li key={index}>{car}</li>
        ))}
      </ul>
    </>
  );
}

export default MyCars;

//lazy() lets you load a component dynamically
//Suspense shows a fallback while the component loads

//Multiple Components - One Suspense component can wrap multiple lazy components:

//main.jsx

import { createRoot } from 'react-dom/client';
import { Suspense, lazy } from 'react';

const Header = lazy(() => import('./Header'));
const Content = lazy(() => import('./Content'));
const Sidebar = lazy(() => import('./Sidebar'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <Content />
        </div>
      </Suspense>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//output
//Loading...
//(After a short moment)
//Header Content Sidebar Content

//Header.jsx

function Header() {
  return (
    <header style={{
      background: '#007bff',
      color: 'white',
      padding: '20px',
      textAlign: 'center',
      marginBottom: '20px'
    }}>
      <h1>My Website</h1>
      <nav style={{ marginTop: '10px' }}>
        <a href="#" style={{ color: 'white', marginRight: '20px' }}>Home</a>
        <a href="#" style={{ color: 'white', marginRight: '20px' }}>About</a>
        <a href="#" style={{ color: 'white' }}>Contact</a>
      </nav>
    </header>
  );
}

export default Header;




