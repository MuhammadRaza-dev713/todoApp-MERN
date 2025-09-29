import React from 'react'


export default function TodoList({ todos, setTodos }) {
    const toggleTodo = async (id) => {
        try {
            const res = await fetch(`/api/todos/${id}`, { method: 'PATCH' })
            const updated = await res.json()
            setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)))
        } catch (err) {
            console.error('Error toggling todo', err)
        }
    }


    const deleteTodo = async (id) => {
        try {
            await fetch(`/api/todos/${id}`, { method: 'DELETE' })
            setTodos((prev) => prev.filter((t) => t._id !== id))
        } catch (err) {
            console.error('Error deleting todo', err)
        }
    }


    if (!todos.length) return <p className="text-gray-500">No todos yet!</p>


    return (
        <ul className="space-y-2">
            {todos.map((todo) => (
                <li
                    key={todo._id}
                    className="flex items-center justify-between border rounded-lg px-3 py-2"
                >
                    <span
                        onClick={() => toggleTodo(todo._id)}
                        className={`flex-grow cursor-pointer ${todo.completed ? 'line-through text-gray-400' : ''}`}
                    >
                        {todo.text}
                    </span>
                    <button
                        onClick={() => deleteTodo(todo._id)}
                        className="ml-2 text-red-500 hover:text-red-700"
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    )
}