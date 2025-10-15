
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRouter');
const app = express();

dotenv.config()
connectDB();
// middleware
// app.use(cors())
app.use(cors({
    origin:["http://localhost:5173",""],
    methods:'GET',
    credentials:true,
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//routes
app.use('/api/users',userRoutes)

// app.post('/', (req,res) => {
//     const {username} =req.body
//     if(!username){
//         return res.status(400).json({
//         status:200,
//         message:"first route",
//         data: {username:username}
//     });
//     }
//     console.log(username)
    // res.status(200).json({
    //     status:200,
    //     message:"first route",
    //     data: {username:username}
    // });
// });



const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log("Server is running")
})