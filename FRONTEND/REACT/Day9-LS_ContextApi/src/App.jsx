import React, {useState} from 'react'
import Navbar from './Components/Navbar'
import UserCard from './Components/UserCard'
import Form from './Components/Form'
import { jsx } from 'react/jsx-runtime';


const App = () => {
  const [toggle, setToggle] = useState(true)
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users"))|| []);
  
  const [updatedData, setUpdatedData] = useState(null)


  const deleteUser = (id) =>{
    let filterUser = users.filter((val)=>{
        return val.id !== id
    })
    console.log(filterUser)
    setUsers(filterUser)
    localStorage.setItem('users',JSON.stringify(filterUser));
  }

  return (
    <div className='p-3 h-screen flex flex-col gap-4 bg-zinc-700 '>
    <Navbar setToogle={setToggle}/>
    {toggle? ( <div className='flex flex-wrap gap-4'>
    {
      users.map((elem)=>{
        return <UserCard  setUpdatedData={setUpdatedData}  deleteUser={deleteUser} key={elem.id} user={elem} setToggle={setToggle}/>
      })
    }
      </div>
    ): (
      <div className='h-[70%] flex-justify-center items-center'>
        <Form updatedData={updatedData} users={users} setUsers={setUsers} setToggle={setToggle}/>
      </div>
    )}
   </div>
   
  );
};

export default App
