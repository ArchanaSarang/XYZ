import { useEffect } from "react";
import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom";
const SignUp = () => {
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usersData, setUsersData] = useState([]);
  

  const adminNavigate = useNavigate();
  const loginNavigate = useNavigate();
  // const[data, setData] = useState({});
  // useEffect(()=>{
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("hi")

      const res = await axios.post("http://localhost:3000/api/users/add", { fullname,email,password },{
       
        headers:{
          Authorization:`Bearer ${localStorage.getItem("token")}`
        }
      });
       console.log("\n\nREs" ,res)
      console.log("setting data as users")
       console.log(res.data.message)
       setUsersData(res.data); //store response data in state
       console.log(`users data : ${res.data}`)
      console.log('recived userData',usersData)
      if (!res) {
        console.log("No Data");
      }
      // console.log(res.data)
      setFullname('')
      setEmail('')
      setPassword('')
    } catch (error) {
      console.log("error : ", error)
    }

  }

  const getUsers = () => {
    adminNavigate('/allusers');
  }
  // const getUsers = async() => {
  //   try {
  //     const resUser = await axios.get("http://localhost:3000/api/users/");
  //     console.log(resUser.data)
  //     setUsers(resUser.data)
  //     console.log('admin users',users)
  //   } catch (error) {
  //             console.log("error : ",error)

  //   }
  //   adminNavigate('/admin')
  // }

  const getLogin = () => {
    loginNavigate('/login');
  }
  return (
    <div className="flex justify-center mt-20">
      <form onSubmit={handleSubmit}>
        <h1 className="text-3xl font-thin mb-10">Welcome to our <span className="text-4xl text-pink-400">Register</span></h1>
        <label>Full Name</label>
        <input className="mx-10 mb-5 border-b outline-0"
          placeholder="Enter your full name"
          onChange={(e) => setFullname(e.target.value)}
          value={fullname}
          type="text" />
        <br />
        <br />

        <label>Email</label>
        <input className="mx-18 mb-10 border-b outline-0"
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          value={email} />

        <br />
        <label className="">Password</label>
        <input className="mx-11 mb-10 border-b outline-0"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password" />
        <br />
        <button className="border rounded px-8 py-2 text-pink-400">Register</button>

        {/* <button onClick={getUsers} className="mx-5 border px-8 py-2 rounded text-pink-400">Show</button> */}

        <button onClick={getLogin} className="mx-15 my-8 border px-8 py-2 rounded text-pink-400">Login</button>
      </form>

    </div>
  )
}

export default SignUp