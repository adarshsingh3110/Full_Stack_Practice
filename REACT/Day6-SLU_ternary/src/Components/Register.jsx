import React, { useState } from 'react'

const Register = ({ setToogle, setUsers }) => {

const [formData, setFormData] = useState({
    name: "",
    email: "",
    password : "",
    image: ""

});

const handleChange = (e) =>{
    let { name, value } = e.target;
    setFormData({...formData, [name]:value});
}

const handleSubmit = (e) =>{
  e.preventDefault();

  setUsers(prev => [...prev, formData]);

  setFormData({
    name: "",
    email: "",
    password : "",
    image: ""
  });
};

  return (
    <div className='w-full max-w-md bg-white rounded-2xl shadow-2xl p-8'>
        <h1>Register</h1>
    <form onSubmit={handleSubmit} className='flex flex-col gap-5' action="">
        <input required value={formData.name} name='name' onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition" type="text" placeholder='Name' />
        <input required value={formData.email} name='email' onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition" type="text" placeholder='Email' />
        <input required value={formData.password} name='password' onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition" type="password" placeholder='Password' />
        <input required value={formData.image} name='image' onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition" type="url" placeholder='image' />
        <button className="w-full p-3 bg-blue-600 text-white font-semibold
          rounded-lg hover:bg-blue-700 active:scale-[0.98]
          transition duration-200 shadow-md">Register</button>
    </form>
    <p className="text-center text-gray-600 mt-6">Already have an Account? <span onClick={()=> setToogle((prev)=> !prev)} className="text-blue-600 font-semibold cursor-pointer
          hover:underline ml-1">Login here</span></p>
    </div>
   
  )
}

export default Register;