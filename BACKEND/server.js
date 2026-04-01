require('dotenv').config();
const express=require('express');
const app=express();
app.use(express.json());
require('./config/db');

app.get('/',(req,res)=>{
    res.send("API IS RUNNING");
});

app.listen(process.env.PORT,()=>{
    console.log("BACKEND IS RUNNING");
})