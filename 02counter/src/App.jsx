import { useState } from 'react'
import './App.css'

function App() {
  // let counter = 5

  let [counter, setCounter] = useState(15)

  const addValue = () => {
    counter = counter + 1;
    if (counter <= 20) {
      setCounter(counter)
    }else {
      console.log("You have reached the inc limit")
    }
  }
  
  function removeValue() {
    counter = counter - 1
    if(counter >= 0) {
      setCounter(counter)
    }else {
      console.log("Value of counter cannot go below 0.")
    }
  }


  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>
        Add Value {counter}
      </button>
      <br />
      <button onClick={removeValue}>
        Remove Value {counter}
      </button>
      <p>Footer: {counter}</p>
    </>
  )
}

export default App
