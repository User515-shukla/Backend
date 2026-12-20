import {app} from "./app.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8","1.1.1.1"]);
import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: './.env'
})
connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server is running on port ${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.error("Mongo db connection failed !!! ", err);
})









/* 1st way to connect databsase through mongoose.
import mongoose from "mongoose";
import{DB_NAME} from "./constant.js";
import express from "express";
const app=express()(
    async()=>{
        try{
            await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
            app.on("error",(error)=>{
                console.log("Error in DB connection",error);
                throw error
            })
            app.listen(process.env.PORT,()=>{
                console.log(`App is listening on port &{process.env.PORT}`);
            })

        }
        catch(error){
            console.error("Error in DB connection",error);
            throw error
        }
    }
)()
    */