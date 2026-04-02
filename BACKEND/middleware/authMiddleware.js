const {verifyToken}=require('../utils/jwt');

module.exports=(req,res,next)=>{
const authHeader=req.headers.authorization;
if(!authHeader){
    return res.status(401).json({message:"NO TOKEN PROVIDED"});
} 
const token=authHeader.split("")[1]; //bearer token
try{
    const decoded=verifyToken(token);
    req.user=decoded();
    next();
}
catch(err){
    return res.status(401).json({message:"INVALID TOKEN"});
}
};