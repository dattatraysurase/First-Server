import express from "express";


const app = express();

const port = 3000;

app.get("/",(req,res)=>{
    res.send("hello")
})

app.get("/player",(req,res)=>{
    res.send("player")
})


app.listen(port,()=>{
    console.log("Server is running")
})