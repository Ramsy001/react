//Select

//A drop down list, or a select box, in React is also a bit different from HTML.
//In HTML, the selected value in the drop down list is defined with the selected attribute:

//HTML

<select>
  <option value="Ford">Ford</option>
  <option value="Volvo" selected>Volvo</option>
  <option value="Fiat">Fiat</option>
</select>

//main.jsx

import { createRoot } from 'react-dom/client'
import { useState } from 'react'

function MyForm() {
  const [myCar, setMyCar] = useState("Volvo");

  const handleChange = (event) => {
    setMyCar(event.target.value)
  }

  return (
    <form>
      <select value={myCar} onChange={handleChange}>
        <option value="Ford">Ford</option>
        <option value="Volvo">Volvo</option>
        <option value="Fiat">Fiat</option>
      </select>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <MyForm />
);

//output
//[Dropdown with Ford, Volvo (selected), Fiat]


