import React, {useState} from 'react'
import Comp1 from './Components/Comp1'
import Comp2 from './Components/Comp2'
import Comp3 from './Components/Comp3'
import Comp4 from './Components/Comp4'
import NestedComp from './Components/NestedComp'


const TestComponents = () => {

 

  return (
    <div>
      <h1>All components</h1>
      <Comp1>
        <NestedComp />
      </Comp1>
      
    </div>
  )
}

export default TestComponents
