import React from "react";
import About from "./About";
let App = ()=>{
  return (
     <div>
      <h1>hello!</h1>
      <h2>bye chlo ab</h2>
      <h3>vapas aao</h3>
      <About name="Adarsh" age={21} city="Vadodara" element={<h1>hello</h1>}>
      <h1>Hello</h1>
      </About>
       {/* {About("Adarsh",21,"Vadodara")} */}
    </div>
   
  );
};

export default App;
