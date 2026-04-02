require('dotenv').config();
require('./config/db');

const express=require('express');
const app=express();
const cors=require('cors');
const authRoutes=require('./routes/authRoutes');

app.use(express.json());
app.use(cors());
app.use('/api/auth',authRoutes);

//TESTING AUTHENTICATION MIDDLEWARE

const authMiddleware=require('./middleware/authMiddleware');
app.get('/api/protected',authMiddleware,(req,res)=>{
    res.json({
        message:"AMAKURU ARINZWE",
        user:req.user
    });

});

app.get('/',(req,res)=>{
    res.send("API IS RUNNING");
});

app.listen(process.env.PORT,()=>{
    console.log("BACKEND IS RUNNING");
})