
const bcrypt=require('bcrypt');
const UserModel=require('../models/userModel');
exports.registerUser= async (findUserByEmail,password,callback)=>{
    const hashedPassword= await bcrypt.hash(password,10);
    UserModel.createUser(email,hashedPassword,callback);
};
exports.loginUser=(email,password,callback)=>{
UserModel.findUserByEmail(email,async(err,results)=>{
    if(err) return callback(err);
    if(results.length===0){
        return callback(null,null);
    }
    const user=results[0];
    const match= await bcrypt.compare(password,user.password);
    if(!match){
        return callback(null,null);   
    }
callback(null,user);
});


};