//The useTransition hook helps you keep your React app responsive during heavy updates.

//It lets you mark some state updates as "non-urgent", allowing other, more urgent updates to happen first.

//When to Use Transitions?
//Use transitions when you have:

    //A slow operation that might freeze the UI
    //Updates that aren't immediately critical
    //Search results that take time to display

//Here's a simple example showing how to use transitions in a search feature:

//main.jsx

import { createRoot } from 'react-dom/client';
import { useState, useTransition } from 'react';

function SearchBar() {
  const [text, setText] = useState('');
  const [results, setResults] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    // Urgent: Update input right away
    setText(e.target.value);

    // Non-urgent: Update search results
    startTransition(() => {
      setResults(e.target.value);
    });
  };

  return (
    <div>
      <input value={text} onChange={handleChange} />
      {isPending ? (
        <p>Loading...</p>
      ) : (
        <p>Search results for: {results}</p>
      )}
    </div>
  );
}
createRoot(document.getElementById('root')).render(
  <SearchBar />
);

//output

// textbox
//Search results for:

//Real-World Example

//main.jsx

import { createRoot } from 'react-dom/client';
import { useState, useTransition } from 'react';

function SearchResults({ query }) {
  // Simulate slow search results
  const items = [];
  if (query) {
    for (let i = 0; i < 1000; i++) {
      items.push(<li key={i}>Result for {query} - {i}</li>);
    }
  }
  return <ul>{items}</ul>;
}

function App() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    // Urgent: Update input field
    setInput(e.target.value);
    
    // Non-urgent: Update search results
    startTransition(() => {
      setQuery(e.target.value);
    });
  };

  return (
    <div>
      <input 
        type="text" 
        value={input} 
        onChange={handleChange} 
        placeholder="Type to search..."
      />
      {isPending && <p>Loading results...</p>}
      <SearchResults query={query} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);

//textbox - Type to search



//useTransition Hook

//The useTransition hook returns two items:

    //isPending: tells you if a transition is active
    //startTransition: function to mark updates as transitions

