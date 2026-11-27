import userService from '../services/userService.js';   

exports.getAllUsers = (req,res)=>{
    const users = userService.getAllusers();
    res.json(users)
}

exports.getElementById = (req,res)=>{
    const user = userService.getElementById(req.param.id)
    if (user)res.json(user)
    else res.status(404).json({message:"user not foun"})
}