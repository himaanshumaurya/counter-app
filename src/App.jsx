import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App(){

  const[counter, setCounter] = useState(11)

  const addValue = () => {
    setCounter(counter + 1)
  }

  const removeValue = () => {
    setCounter(counter - 1)
  }

  return(
    <>
    <h1 style={{color: "#a8a032"}}>Value = {counter}</h1>
    <br />
    <button onClick={addValue} style={{color: "#32a846"}}>Add Value</button>
    <button onClick={removeValue} style={{color: "#a83244"}}>Remove Value</button>

    </>
  )
}

export default App
