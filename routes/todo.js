import { Router } from 'express';

const router = Router();

let todos = [
    {
        id: 1,
        title: "task 1",
        done: false
    },
    {
        id: 2,
        title: "task 2",
        done: false
    },
    {
        id: 3,
        title: "task 3",
        done: false
    },
]
let nextId = 4

router.get('/', (req, res) => {
    res.json(todos)
})

router.get('/:id', (req, res) => {
    const todo = todos.find(t => t.id == Number(req.params.id))
    if (!todo) return res.status(404).send("Task does not exist");
    res.json(todo)
})

router.post('/', (req, res) => {
    const todo = {
        id: nextId++,
        title: req.body.title,
        done: false
    }
    todos.push(todo)
    res.status(201).send("task added successfully")
})

router.put('/:id', (req, res) => {
    const todo = todos.find(t => t.id == Number(req.params.id))

    if (!todo) {

        return res.status(404).send("task does not exist")
    }

    if (req.body.title !== undefined) todo.title = req.body.title
    if (req.body.done !== undefined) todo.done = req.body.done

    res.json(todo)

})


router.delete('/:id', (req, res) => {
    let todo = todos.find(t => t.id == Number(req.params.id))
    if (!todo) return res.status(404).send("Task does not exist");

    todos = todos.filter(t => t.id !== Number(req.params.id))
    res.status(200).send("Taks deleted sucessfully!")
})


export default router