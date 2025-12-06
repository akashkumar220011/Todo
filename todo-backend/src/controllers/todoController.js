import Todo from "../models/Todo.js";
import { redisClient } from "../config/radis.js";


export const getTodos = async (req, res)=>{
    const cached = await redisClient.get("todos");

    if(cached) return res.json(JSON.parse(cached));
    const todos = await Todo.find();
    await redisClient.set("todos", JSON.stringify(todos));
    res.json(todos);
};

export  const addTodo = async (req, res)=>{
    const todo = await Todo.create(req.body);
    await redisClient.del("todos");
    res.json(todo);
}