import React, {useState} from 'react'
import Navbar from './Components/Navbar'
import UserCard from './Components/UserCard'
import Form from './Components/Form'


const App = () => {
  const [toggle, setToggle] = useState(false)
  const [users, setUsers] = useState([])
  return (
    <div className='p-3 h-screen flex flex-col gap-4 bg-zinc-700 '>
    <Navbar setToogle={setToggle}/>
    {toggle? ( <div className='flex gap-4'>
    {
      users.map((elem)=>{
        return <UserCard user={elem} setToggle={setToggle}/>
      })
    }
      </div>
    ): (
      <div className='h-[70%] flex-justify-center items-center'>
        <Form setUsers={setUsers} setToggle={setToggle}/>
      </div>
    )}
   </div>
   
  );
};

export default App
