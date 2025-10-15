const express = require('express');
const Auth = require("../MIddleware/Auth")
const {createUser,getUsers,deleteUser,loginUser} = require('../controllers/userController');

const router = express.Router();

router.post('/add',Auth,createUser);
router.get('/',getUsers);
router.delete('/:id',Auth, deleteUser)
router.post('/login',loginUser)
module.exports=router;