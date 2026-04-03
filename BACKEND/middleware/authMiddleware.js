const {verifyToken}=require("../utils/jwt");
module.exports=(req,res,next)=>{
const authHeaders=req.headers.authorization;
if(!authHeaders){
    return res.status(401).json({message:"NTA TOKEN YATANZWE"});

}
const token=authHeaders.split("")[1];
try{
    const decoded=verifyToken(token);
    req.user=decoded;
    next();
}
catch(err){
return res.status(401).json({message:"TOKEN WATANZE SIYO"});
}
};