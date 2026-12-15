import React from 'react'

const UserCard = ( {user} ) => {
  return (
    <div className="w-72 bg-white rounded-2xl shadow-lg
                    overflow-hidden hover:-translate-y-1
                    hover:shadow-xl transition duration-300">
      <div className="w-full h-56 overflow-hidden bg-gray-100">
        <img className='h-full w-full object-cover' src={user.image} alt="" />
      </div>
      <div className='p-5'>
        <h1 className='text-xl font-bold text-gray-800'>{user.name}</h1>
        <p className="text-gray-500 mt-1 break-all">{user.email}</p>
        </div>
        <button  className="w-full mt-5 py-2.5 bg-red-500
                     text-white font-semibold rounded-lg
                     hover:bg-red-600 transition">Delete</button>
    </div>
  )
}

export default UserCard
