import React, { useEffect, useState } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'


export default function App() {
  const [todos, setTodos] = useState([])


  useEffect(() => {
    fetch('/api/todos')
      .then(r => r.json())
      .then(setTodos)
      .catch(console.error)
  }, [])


  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">MERN Todo</h1>
        <TodoForm onCreate={(newTodo) => setTodos(prev => [newTodo, ...prev])} />
        <TodoList todos={todos} setTodos={setTodos} />
      </div>
    </div>
  )
}