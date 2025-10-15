import { useState } from "react"
import axios from 'axios'
const Login = () => {
    const [userLogin, setUserLogin] = useState({
        username: '',
        password: ''
    });

    const handleUsername = (e) => {
        setUserLogin({
            ...userLogin,
            username: e.target.value
        });
    }
    const handlePassword = (e) => {
        setUserLogin({
            ...userLogin,
            password: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log('welcome to FrontEnd_login')
            const res = await axios.post("http://localhost:3000/api/users/login",
                {
                    username:userLogin.username,
                    password:userLogin.password
                });
                console.log(userLogin.username)
            console.log('login success:', res.data);

            //store token in localstorage if using jwt
             localStorage.setItem("token",res.data.token)
        }catch(error) {
            console.log("login failed: ",error.message);
        }

};
return (
    <div className="flex justify-center mt-20">

        <form onSubmit={handleSubmit}>
            <h1 className="text-3xl font-thin mb-10">Welcome to our <span className="text-4xl text-pink-400">Login</span></h1>
            <label className="p-2">Username: </label>
            <input className="border-b ms-10 p-2" type="text"
                placeholder="Registred name"
                onChange={handleUsername}
                value={userLogin.username} />
            <br />
            <br />
            <label className="p-2">Password: </label>
            <input className="border-b ms-10 p-2" type="password"
                placeholder="Registered password"
                onChange={handlePassword}
                value={userLogin.password} />
            <br />
            <br />
            <br />
            <button className="ms-35 border px-3 py-2 rounded" type="submit">Submit</button>

        </form>
    </div>
)
}

export default Login