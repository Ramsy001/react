//The ternary operator is a simplified conditional operator like if / else.

//Syntax
//condition ? expression_if_true : expression_if_false

//Example 1
if (authenticated) {
  renderApp();
} else {
  renderLogin();
}

//Using ternary operator

authenticated ? renderApp() : renderLogin();
