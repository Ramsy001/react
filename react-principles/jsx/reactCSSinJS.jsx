//CSS-in-JS is a styling technique where you can write CSS directly in your JavaScript code.
// This approach allows you to:

    //1.Write CSS using JavaScrip
    //2.Create component-scoped styles
    //3.Use dynamic styles based on props
    //4.Avoid CSS class name conflicts

//In this tutorial, we'll use the popular styled-components library.

//To install styled-components, run the following command:

//npm install styled-components

//main.jsx

import { createRoot } from 'react-dom/client';
import styled from 'styled-components';

const MyHeader = styled.h1`
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
`;

function App() {
  return (
    <>
      <MyHeader>Welcome!</MyHeader>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//output 
//Welcome

//Props in Styled Components

//Another powerful feature of CSS-in-JS is the ability to use props to make styles dynamic.
//Let's create an example where we have two buttons, one primary and one secondary.

//main.jsx

function App() {
  return (
    <div>
      <Button btntype="primary">Primary Button</Button>
      <br />
      <br />
      <Button>Secondary Button</Button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//Extending Styles

//For example, we can create a PrimaryButton and SuccessButton that both have the same styles as the Button component, but they also have separate background colors:
import { createRoot } from 'react-dom/client';
import styled from 'styled-components';

const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
`;

const PrimaryButton = styled(Button)`
  background-color: #007bff;
`;

const SuccessButton = styled(Button)`
  background-color: #28a745;
`;

function App() {
  return (
    <div>
      <PrimaryButton>Primary</PrimaryButton>
      <SuccessButton>Success</SuccessButton>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);



//Component-Scoped Styles

//If we view the source of the page in the example above, the buttons will have unique class names like bSOFjJ and pkxvl, and will be refering to the CSS with the same unique class names in the style section


//Global Styles

import { createRoot } from 'react-dom/client';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  h1 {
    color: white;
    background-color: purple;
    font-family: Arial, sans-serif;
  }

  .myparagraph {
    font-family: courier, monospace;
    color: blue;
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <h1>Welcome!</h1>
      <p className="myparagraph">This paragraph is styled with global styles.</p>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

       




