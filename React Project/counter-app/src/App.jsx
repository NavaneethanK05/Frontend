import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  //currentValue, setterFunction = useState(initialValue)
  return (
   
    <div className="container">
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <button className="btn1" onClick={()=> setCount(count+1)}>Increment</button>
      <button className="btn2" onClick={()=> setCount(count-1)} disabled={count===0}>Decrement</button>
      <button className="btn3" onClick={()=> setCount(0)}>Reset</button>
    </div>
    
  );
};

export default App
