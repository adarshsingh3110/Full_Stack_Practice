import React, { useEffect, useState } from 'react';
import  axios from "axios";
import NoteCard from './Components/NoteCard';

const App = () => {
  const [formValues, setFormValues] = useState({
  title: "",
  description: ""
})

  const[updateNoteId ,setUpadteNoteId] = useState(null);
  const[allNotes, setAllNotes] = useState([]);

  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }


  let getAllNotes = async () => {
    try{
      let res = await axios.get("http://localhost:3000/notes/allNotes");
      // console.log(res)
      setAllNotes(res.data.data)
    } catch(error){
      console.log("error in get all notes api", error);
    }
  }
  
  useEffect(()=>{
    getAllNotes();
  },[]);


    const handleSubmit = async (e) => {
    e.preventDefault()

    if(updateNoteId){
      //api call for update note
       // api call
    let res = await axios.put(`http://localhost:3000/notes/${updateNoteId}`, formValues);
    console.log(res);
      setUpadteNoteId(null);
    } else {
       // api call for create note
    let res = await axios.post("http://localhost:3000/notes/create", formValues);
    console.log(res);
    }

    console.log(formValues)
    setFormValues({
      title: "",
      description: ""
    });
    getAllNotes();
  }
  

  let deleteNote = async (id) =>{
    try{
      let res = await axios.delete(`http://localhost:3000/notes/${id}`);
      console.log(res);
      getAllNotes();
    }catch(error){
      console.log("error in delete note", error);
    }
  }

  let noteForUpdate = (note) =>{
    console.log(note);
    setUpadteNoteId(note._id);
    setFormValues({
      title:note.title,
      description: note.description
    })
  }

  return (
    <div className='min-h-screen p-5 flex flex-col items-start gap-5 bg-black text-white'>
      <h1 className='text-3xl font-bold'>Notes app</h1>

      <form
        onSubmit={handleSubmit}
        className='w-full max-w-sm flex flex-col gap-6 p-5 border border-slate-700 rounded-xl'
      >
        <input
          type='text'
          name='title'
          placeholder='Title'
          value={formValues.title}
          onChange={handleChange}
          className='w-full px-3 py-3 bg-transparent border border-slate-700 rounded-md placeholder-slate-300 focus:outline-none focus:border-blue-500'
        />
        <input
        minLength={20}
        required
          type='text'
          name='description'
          placeholder='Description'
          value={formValues.description}
          onChange={handleChange}
          className='w-full px-3 py-3 bg-transparent border border-slate-700 rounded-md placeholder-slate-300 focus:outline-none focus:border-blue-500'
        />
        <button className='w-full py-3 bg-blue-500 rounded-md font-medium hover:bg-blue-600 transition'>
          {updateNoteId ? "Update note " : "Add note"}
        </button>
      </form>

    <div className='flex flex-wrap gap-4'>
  {allNotes.map((val) => (
    <NoteCard key={val._id} note={val} noteForUpdate={noteForUpdate} deleteNote ={deleteNote} />
  ))}
</div>
    </div>
  )
}

export default App