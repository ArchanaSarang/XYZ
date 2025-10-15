
require("dotenv").config()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');


const User = require('../models/user');

// Add a new user
// POST - /api/users/add
const createUser = async(req,res) => {
    try {
        const {fullname,email,password} = req.body;
        // const token = req.headers["authorization"].split(" ")[1];
        
        // console.log(token)

        // const result = jwt.verify(token,"secretKey")
        // console.log(result)
        console.log(req.body)

        const hashedPassword = await bcrypt.hash(password,10)
        // console.log('username is: ',username)
        // console.log(`in backend, username is ${username} and email is ${eamil}`)

          


        if(!fullname || !email){
        // if(!username && email){
          return res.status(400).json({
                status:400,
                message:'All fields are requireddd'
            });
        }
            
            const newUser = new User({
                fullname,
                email,
            password:hashedPassword});
            // const newUser = new User({username, email});
            const savedUser=await newUser.save();
            console.log(savedUser)
            res.status(200).json({savedUser});
            // res.json({ message: "User received", data: req.body }); //sends saved data back
        
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });     
    }
}

// fetch all users

const getUsers = async(req,res) => {
    try {
        const users= await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({
            message:'server error',
            error:error.message
        });
    }
}


const deleteUser = async(req,res) =>{
    try{
        const user = await User.findByIdAndDelete(req.params.id);

        if(!user){
           return res.status(404).json({
                message:'User not found'
            });
        }

        res.json({
            message:'User deleted successfully'
        });
    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}

const loginUser = async(req,res) => {
    try {
        // console.log(req.body)
        const {username,password} = req.body;
        //check if the user exist
        const user = await User.findOne(
            {
                fullname:username,
            });
            // console.log(username,password)
        // console.log(`${username} is trying to login with ${password}` )
        // console.log(user.password)
        if(!user.fullname){
            return res.status(400).json({
                message:'Invalid credentials'
            })
        }
        //compare password
        const isMatch = await bcrypt.compare(password,user.password);;
        console.log(`password is ${password} and hash is ${user.password}`)
        // try{
        //     const isMatch1 = await  bcrypt.compare(password,user.password);
        //     isMatch=isMatch1;
        //     console.log(`matching is ${isMatch}`)
        // }catch(err){
        //     console.log("bcrypt error : ",err)
        // }
        // const isMatch =true;
        if(!isMatch){
            return res.status(400).json({
                message:'Invalid email or passwod'
            })
        }

        //generate JWT
        
    //    const token = jwt.sign({userId:user._id,username:user.fullname},process.env.JWT_SECRET,{expiresIn:"1h"})
    const token = jwt.sign({userId:user._id,username:user.fullname},process.env.JWT_SECRET)
       console.log(token)
    res.json({
    message:'login successful',token});

        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:'server error'
        })     
    }
}

module.exports = {createUser,getUsers, deleteUser,loginUser};