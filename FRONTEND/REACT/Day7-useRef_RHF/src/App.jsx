import React, { useRef } from 'react'
import Form from './Components/Form'
import RHF from './Components/RHF';

const App = () => {
  console.log("app rerendering...")
  let inpRef = useRef();
  
  return (
    <div className='h-screen p-5 bg-gray-400 w-full'>
      <h1 className='mb-8'>Hey this is form</h1>
      {/* <Form /> */}
      <RHF />
    </div>
  )
}

export default App
