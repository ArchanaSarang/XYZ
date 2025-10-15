const mongoose = require('mongoose');

const uesrSchema = new mongoose.Schema({
    fullname:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{
        type:String, 
        required:true
    },


    // email:String,
    
});

const User = mongoose.model('User', uesrSchema);

module.exports = User;