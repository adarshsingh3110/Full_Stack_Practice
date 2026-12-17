import React from 'react'

const NoteCard = ({ note, deleteNote, noteForUpdate }) => {
  return (
    <div className='w-full sm:w-72 flex flex-col gap-3 border border-slate-700 p-4 rounded-xl'>
      <h2 className='text-xl font-semibold break-words'>{note.title}</h2>
      <p className='text-sm text-slate-300 break-words'>
        {note.description.length > 20
      ? note.description.substring(0,20)
      : note.description}</p>

      <div className='flex justify-between mt-auto pt-2'>
        <button
        onClick={()=> noteForUpdate(note)}
         className='px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md transition'>
            update
        </button>
        <button 
        onClick={()=>deleteNote(note._id)}
        className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition'>
          Delete
        </button>
      </div>
    </div>
  )
}

export default NoteCard