import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import ListGroup from './components/ListGroup'

const App = () => {

 const [todos , setTodos] = useState([
  {
  id: 1 ,
  title : "learn react",
 },
 {
  id: 2 ,
  title : "learn java",
 },
 {
  id: 3 ,
  title : "learn python",
 },
]);

const [edit , setEdit] = useState({
  todo : {},
  isEdit : false,
});


//removeTodo

const removeTodo = (id) => {
 setTodos(todos.filter((todo) => todo.id !== id));
};




//add todo
const addTodo = (title) => {
  setTodos([{ id: crypto.randomUUID() , title } , ...todos]);
}

//editTodo
const editTodo = (todo) => {
  setEdit({todo : todo , isEdit : true});
};

//updateTodo
const updateTodo = (updatedTodo) => {
  setTodos(
    todos.map((todo) => todo.id === updatedTodo.id ? updatedTodo : todo)
  );
  setEdit({
    todo : {},
    isEdit : false,
  });
};




  return (
    <>
   <Navbar />

    <div className=" m-5  flex justify-between flex-col items-center p-8 ">
      <Form 
      addTodo={addTodo}
      edit = {edit}
      updateTodo = {updateTodo}
      />

     <ListGroup 
     todos = {todos}
     removeTodo = {removeTodo}
     editTodo = {editTodo}
     />
    </div>
    </>
  )
}

export default App
