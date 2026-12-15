import React from 'react'

const Navbar = ({ setToogle }) => {
  return (
    <div className='p-4 flex rounded items-center bg-black justify-between text-white'>
      <div>
        <img className='rounded-full' width={35}src="https://tse1.mm.bing.net/th/id/OIP.qp_LN0rfFLziKT4SOs4tDAHaHa?r=0&pid=Api&P=0&h=180" alt="" />
      </div>
      <div className='flex gap-6 font-semibold'>
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
      <button onClick={()=> setToogle((prev)=> !prev)} className='p-2 bg-blue-700 text-white cursor-pointer rounded'>Create user</button>
    </div>
  )
}

export default Navbar
