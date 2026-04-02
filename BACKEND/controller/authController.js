const authService=require('../services/authService');

exports.register=(req,res)=>{

const {email,password}=req.body;
authService.registerUser(email,password,(err)=>{

    if(err){
        return res.status(500).json({
message:"Kwiyandikisha Byanze"
        });
    }
    res.json({message:"Kwiyandikisha Byagenze Neza"});

});

};