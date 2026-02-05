import express from 'express'
import os from "os"
import { pid } from 'process'


const app =express()

app.get("/cpu",(req,res)=>{
    res.json({
        Cpu:os.cpus().length
    })
})
app.get("/",(req,res)=>{
    res.json({
        message :"Hello World"
    })
})
app.get("/pid",(req,res)=>{
    res.json({
        pid:process.pid
    })
})
export default app