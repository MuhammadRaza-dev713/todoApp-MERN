const express = require('express')
const router = express.Router()
const Todo = require('../models/TodoModel')


// GET all
router.get('/', async (req, res) => {
const todos = await Todo.find().sort({createdAt: -1})
res.json(todos)
})


// POST create
// router.post('/', async (req, res) => {
// const { text } = req.body
// const todo = await Todo.create({ text })
// res.status(201).json(todo)
// })

router.post('/', async (req, res) => {
  try {
    const { text } = req.body
    if (!text) {
      return res.status(400).json({ message: 'Text is required' })
    }
    const todo = await Todo.create({ text })
    res.status(201).json(todo)   // ✅ ensure JSON response
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})



// PATCH toggle
router.patch('/:id', async (req, res) => {
const { id } = req.params
const todo = await Todo.findById(id)
if(!todo) return res.status(404).json({message:'Not found'})
todo.completed = !todo.completed
await todo.save()
res.json(todo)
})


// DELETE
router.delete('/:id', async (req, res) => {
await Todo.findByIdAndDelete(req.params.id)
res.status(204).end()
})


module.exports = router