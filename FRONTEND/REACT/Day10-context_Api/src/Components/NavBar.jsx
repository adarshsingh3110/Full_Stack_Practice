
import React, { useContext } from 'react'
import { MyShop } from '../Context/MyWebsite'

const NavBar = () => {
 let { setIsCartOpen } = useContext(MyShop);
  return (
    <div className='flex rounded items-center justify-between bg-black p-5 text-white'>
      <div>logo</div>
      <div className='flex gap-10 text-xl'>
        <p onClick={()=> setIsCartOpen(false)} className='cursor-pointer'>Home</p>
        <p onClick={()=> setIsCartOpen(true)} className='cursor-pointer'>Cart</p>
      </div>
      <button>Login</button>
    </div>
  )
}

export default NavBar
