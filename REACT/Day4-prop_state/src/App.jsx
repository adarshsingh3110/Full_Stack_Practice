import React, { useState } from 'react';


const App = ()=> {
  let [count, setCount] = useState(0); //function ke bahar nhi kr skte
 
  let [flag, setFlag] = useState(true);
  console.log(flag);

  // let count = 10;
  console.log(count);

  return (
    <div>
    
     <h1>Count is -{count}</h1>
     <button onClick={() =>{
      setCount(count + 1)
      
     
     }}>Increment</button>
     <button onClick={()=>{
      setFlag(false)
     }}>Change boolean</button>

    </div>
  )
}

export default App

