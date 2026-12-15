import React, { useState } from 'react'
import Login from './Components/Login'
import Register from './Components/Register'
import UserCard from './Components/UserCard';

const App = () => {
  const [toggle, setToogle] = useState(false);
  const[users, setUsers] = useState([]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-8">
      <Register setUsers={setUsers} setToogle={setToogle}/>

      <div className="max-w-6xl mx-auto mt-10 flex flex-wrap gap-6 justify-center">
         {users.map((elem) =>(
         <UserCard user={elem}/>)) }
      </div>
      
    </div>
  );
};

export default App
