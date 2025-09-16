import React from 'react'
import ListItem from './ListItem'

const ListGroup = ({ todos , removeTodo , editTodo }) => {
  return (
    <ul className='mt-20 flex justify-between flex-col items-center w-full bg-purple-200 p-8 rounded-lg'>

     {todos.map((todo) => (
      <ListItem 
      key={todo.id}
      todo = {todo}
      removeTodo = {removeTodo}
      editTodo = {editTodo}
              />
     ))}
        
             
        
      
      </ul>
  )
}

export default ListGroup
