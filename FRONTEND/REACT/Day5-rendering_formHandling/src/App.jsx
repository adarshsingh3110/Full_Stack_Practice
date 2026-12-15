import React, { useState } from 'react'

const App = () => {
  // usestate:- state maintain krne ke liye ,own componenet ko rerender krne ke liye
  // state update krne ke liye, interactivity provide krta hai
console.log("app rendering...")
const [count, setCount] = useState(0)
const [user, setUser] = useState({
  name: "Adarsh",
})


  return (
    <div>
      <h1>Count is - {count}</h1>
      <h1>Name is - {user.name}</h1>
      <button onClick={()=>{
        setCount(count + 1);
      }}>Increment</button>
      <button onClick={()=>{
        
        setUser({name:"Sonal"});
      }}>Change name</button>
    </div>
  )
}

export default App
