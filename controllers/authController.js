const users = require("../models/userModel");


//POST API
//register a newuser
const newUser = (req,res) => {
    const {name,email,password,role}=req.body;

    if(!name || !email || !password || !role){
    return res.status(201).json({message:"All fields are required."});
    }
    else{
    return res.status(400).json({message :"newuser not found"});
    }
}

//login
const loginUser =(req,res) => {
    const{email,password} = req.body;

if(!email || !password){
    return res.status(400).json({message :"All  fields are required"});
}
const loginUser = users.find(data => data.email === email && data.password === password)

if(loginUser){
    res.status(200).json({message:"ok",loginUser});
}else{
    res.status(401).json({message :"Unauthorized"});
}
}

module.exports = {newUser, loginUser};
