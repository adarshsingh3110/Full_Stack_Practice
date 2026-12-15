import React, { useState } from 'react'
// import Card from './Components/Card'
// import Contact from './Components/Contact'
// import About from './Components/About'

const Web = () => {
//  let arr = [2,4,5,6,7,8,9,0,8,7,6,5,4,3,2,1];
 const[formData, setFormData]= useState({
    // name: "",
    // email: "",
    // password: "",
})
console.log("formdata->", formData);

const handleChange = (e) =>{
    let { name, value } = e.target; 
    setFormData({...formData, [name]: value})
}
  return (
    <div className='flex flex-col gap-5 w-60'>
      {/* {arr.map((elem, index)=>{
            return  <Card key={index} />
        })} */}

    <input name='name' onChange={handleChange}  className="border-2 "type="text" placeholder='Name'  />
    <input name='email' onChange={handleChange} className="border-2"type="text" placeholder='Email' />
    <input name='password' onChange={handleChange} className="border-2"type="text" placeholder='Password' />

         <h1>Name:- {formData.name}</h1>
         <h1>Email:- {formData.email}</h1>
         <h1>Password:- {formData.password}</h1>
       
    </div>
  );
};

export default Web
