import express from 'express';
import router from './routes/todo.js';
const app = express();

app.use(express.json());

// const todoRoutes = router;
app.use('/todos', router)


app.get('/', (req, res) => {
    res.send("the server is now  working")
});


app.listen(5000, () => {
    console.log("the server is listening on port 5000")
})
