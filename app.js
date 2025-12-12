import express from "express";
import cors from 'cors'
import cookieParser from "cookie-parser";
 
const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());


import userRouter from "./src/route/user.route.js";

app.use("/api/v1/employees", userRouter)




export default app;
