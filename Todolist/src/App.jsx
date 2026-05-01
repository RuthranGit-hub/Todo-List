import React from 'react'
import './App.css'
import TodoInput from './Components/TodoInput'
import { nanoid } from 'nanoid'
import TodoList from './Components/TodoList'
import Filter from './Components/Filter'

function App() {
  const [todos, setTodo] = React.useState([])
  const [filter, setFilter] = React.useState("all")

  function addText(text) {
    setTodo([
      ...todos,
      {
        id: nanoid(),
        text,
        completed: false
      }
    ])
  }

  function toggleTodo(id) {
    setTodo(todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    ))
  }
  
  function deleteTodo(id) {
    setTodo(todos.filter(todo => todo.id !== id))
  }

  function clearTodos(id) {
    setTodo(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed
    if (filter === "completed") return todo.completed
    return true
  })

  return (
    <div className="app">
      <h1>Todo-list</h1>

      <TodoInput addText={addText} />

      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />

      <Filter
      setFilter={setFilter}
      clearTodos={clearTodos}
      todos={todos}/>
    </div>
  )
}

export default App