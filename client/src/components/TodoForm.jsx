import React, { useState } from 'react'


export default function TodoForm({ onCreate }) {
    const [text, setText] = useState('')


    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!text.trim()) return


        try {
            const res = await fetch('/api/todos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            })
            const data = await res.json()
            onCreate(data)
            setText('')
        } catch (err) {
            console.error('Error creating todo', err)
        }
    }


    return (
        <form onSubmit={handleSubmit} className="flex mb-4">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter a new todo"
                className="flex-grow border rounded-l-lg px-3 py-2 focus:outline-none focus:ring"
            />
            <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600"
            >
                Add
            </button>
        </form>
    )
}