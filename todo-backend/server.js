import express from "express";
import cors from "cors";
import connectDb from "./src/config/db.js";
import dotenv from "dotenv";
import todoRoutes from "./src/routes/todoRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

connectDb();

app.use("/api/todos", todoRoutes);

app.listen(5000, ()=>{
    console.log("Server is runnig at 5000")
})