import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter,setCounter]=useState(15)


  // let counter = 15;
  const addValue = () => {
    if(counter<20)
      setCounter(counter + 1)
    else {
      setCounter(0)
    }
  }
  const removeValue = () => {
     if(counter>0)
      setCounter(counter - 1)
    else {
      setCounter(0)
    }

  }
  return (
    <>
     <h1>Chai aur React </h1>
     <h2>Counter value : {counter}</h2>
      <button
        onClick={addValue}
      >Add value</button>
      <br />
      <br />
     <button onClick={removeValue}>Remove value</button>
     <p>Counter game</p>
    </>
  )
}

export default App
