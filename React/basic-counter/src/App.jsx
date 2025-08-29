import { useState } from 'react'
import './App.css'

function App() {
  let [count, setCount] = useState(0)

   const addvalue = () =>{
      setCount(count + 1);
     }
   const decvalue =() =>{
    if(count > 0){
      setCount(count -1)
    }
    else {
      alert("Value cannot be less than 0");
    }
   }
  return (
    <>
    <h1> VALUE COUNTER {count}</h1>
    <button onClick={addvalue}>increment</button>
    <br />
    <br />
    
    <button onClick={decvalue}>decrement</button>

    </>
  )
  
}


export default App
