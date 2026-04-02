require('dotenv').config();
const express=require('express');
const app=express();
require('./config/db');


app.listen(process.env.PORT,()=>{
  console.log("BACKEND IS RUNNING");
})