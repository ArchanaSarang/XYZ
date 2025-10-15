import { Route, Routes } from "react-router-dom"
import Home from "../Components/Home"
import SignUp from "../Components/SignUp"
import AllUsers from "../Components/AllUsers"
import Login from "../Components/Login"
const Mainroutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/allusers" element={<AllUsers/>}/>
        <Route path="/login" element={<Login/>}/>
    </Routes>
  )
}

export default Mainroutes