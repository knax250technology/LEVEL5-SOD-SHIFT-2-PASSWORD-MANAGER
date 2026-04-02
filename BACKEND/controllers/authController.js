const authService=require('../services/authService');
const {generateToken}=require("../utils/jwt");

exports.register= (req,res) => {
const{email,password}=req.body;
authService.registerUser(email,password,(err)=>{
if(err){
    console.error("REGISTER ERROR:", err);
    return res.status(500).json({message:"KWIYANDIKISHA BYANZE"});
}
res.json({message:"KWIYANDIKISHA BYAGENZE NEZA"});
});
};
exports.login=(req,res)=>{
const{email,password}=req.body;
authService.loginUser(email,password,(err,user)=>{
if(err){
    return res.status(500).json({message:"KWINJIRA BYANZE"});
    
}
if(!user){
    return res.status(401).json({message:"Ibyo Washyizemo Sibyo"})
}
const token=generateToken(user);
res.status(200).json({token});
})

}