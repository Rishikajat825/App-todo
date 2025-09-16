import React from 'react'

const ListItem = ({ todo , removeTodo , editTodo}) => {
  return (
    <li className='w-full p-5 border-2 border-gray-200 rounded-lg mt-5 flex justify-between items-center font-bold font-sans text-xl'>
    <h3>{todo.title}</h3>
        

        <span className=''>
            <button onClick={() => removeTodo(todo.id)}  className=' m-2 px-4 py-2 bg-red-500 text-white hover:bg-red-300 cursor-pointer rounded-lg font-bold font-sans border-grey'>&#10006;</button>
            <button onClick={() => editTodo(todo)}  className='m-2 px-4 py-2 bg-yellow-500 text-gray-900 hover:bg-yellow-300 cursor-pointer rounded-lg font-bold font-sans border-grey'>&#9999;</button>
        </span>
        
        
                </li>
  )
}

export default ListItem
