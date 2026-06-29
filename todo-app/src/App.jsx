 // A component in react is just a function that returns jsx
 // A functional component is a comparmentalized body of logic
 // We render the child components into one parent component 
 // With React we can just use the same code again and again for a repetitive action and not rewrite it as in html
// jsx is just html that can have js written inside it which is very convenient

import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"

import {useState,useEffect} from 'react'


function App() {
  // const todos = [
  // { input: 'Hello! Add your first todo!', complete: true },
  // { input: 'Get the groceries!', complete: false },
  // { input: 'Learn how to web design', complete: false },
  // { input: 'Say hi to gran gran', complete: true },
  // ]

// Use state is a react hook which are functionalities for manipulating or managing data on a page

  const [todos,setTodos] = useState([
    {input: 'Hello! Add your first todo!', complete: true}
  ])
  const [selectedTab,setSelectedTab]=useState('Open')

  // Create a function to add todos
  function handleAddTodo(newTodo){
    const newTodoList=[...todos,{input:newTodo,complete:false}]
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

    // Create a function to edit todos
  function handleCompleteTodo(index){
    // update/edit/modify
    let newTodoList=[...todos]
    let completedTodo=todos[index]
    completedTodo['complete']=true
    newTodoList[index]=completedTodo
    setTodos(newTodoList)
        handleSaveData(newTodoList)
  }
    // Create a function to delete todos
  function handleDeleteTodo(index){
    let newTodoList=todos.filter((val,valIndex)=> {
      return valIndex !== index
    })
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleSaveData(currTodos){
    localStorage.setItem('todo-app',JSON.stringify({todos:currTodos}))
  }

    useEffect(()=>{
      if(!localStorage || !localStorage.getItem('todo-app')){return}
      console.log('here')
        let db=JSON.parse(localStorage.getItem('todo-app'))
        setTodos(db.todos)
      },[])

  return (  
    <>
      <Header todos={todos} />
      <Tabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} todos={todos}/>
      <TodoList handleCompleteTodo={handleCompleteTodo} handleDeleteTodo={handleDeleteTodo} selectedTab={selectedTab} todos={todos}/>
      <TodoInput handleAddTodo={handleAddTodo} />
    </>
  )
}

export default App
