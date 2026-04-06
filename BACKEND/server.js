require('dotenv').config();
require('./config/db');
const cors=require('cors');
const express=require('express');
const app=express();
const authRoutes=require('./routes/authRoutes');
app.use(express.json());
app.use('/api/auth',authRoutes);
app.use(cors());

//TESTING AUTHENTICATION MIDDLEWARE

const authMiddleware=require('./middleware/authMiddleware');
app.get('/api/protected',authMiddleware,(req,res)=>{
    res.json({
        message:"AMAKURU ARINZWE",
        user:req.user
    });

});



app.listen(process.env.PORT,()=>{
  console.log("BACKEND IS RUNNING");
})