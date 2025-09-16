import React, { useState , useEffect } from 'react'

const Form = ({ addTodo , edit , updateTodo }) => {

const [title , setTitle] = useState("");

const handleSubmit = (e) => {
  e.preventDefault();
  if(!edit.isEdit){
     addTodo(title);
  }else{
    updateTodo({ id : edit.todo.id , title});
  }
 
  setTitle("");
};

useEffect(() => {
  setTitle(edit.todo.title);
}, [edit]);


  return (
   <form className='flex justify-between flex-col items-center w-full' onSubmit={(e) => handleSubmit(e)}>
        <input type="text" onChange={(e) => setTitle(e.target.value)} value={title} placeholder='Enter your todo' className='w-full p-5 border-2 border-gray-500 rounded-lg focus:outline focus:outline-purple-600 font-bold text-2xl' />
        <button className=' shadow-xl/30 cursor-pointer mt-5 w-70 p-5 border-2 border-gray-500 bg-purple-600 text-white font-bold font-sans rounded-lg'>Save</button>
      </form>
  )
}

export default Form
