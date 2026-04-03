require('dotenv').config();
require('./config/db');

const express=require('express');
const app=express();
const authRoutes=require('./routes/authRoutes');
app.use(express.json());
app.use('/api/auth',authRoutes);




app.listen(process.env.PORT,()=>{
  console.log("BACKEND IS RUNNING");
})