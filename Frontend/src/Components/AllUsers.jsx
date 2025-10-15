import { useEffect, useState } from "react";
import axios from 'axios'

const AllUsers = () => {
    const [users, setUsers] = useState([]);
   
    const getUsers = async () => {
        try {
            const resUser = await axios.get("http://localhost:3000/api/users/");
            console.log(resUser.data)
            const allUsers = resUser.data
            setUsers(allUsers)
            console.log('admin users', users)
        } catch (error) {
            console.log("error : ", error)

        }
    };
    useEffect(() => {

        getUsers();
    }, [])


   

    const deleteHandler = async(id) => {
        try{
            await axios.delete(`http://localhost:3000/api/users/${id}`)
            setUsers(users.filter((user)=>user._id!==id));
        }catch(err){
            console.log('delete error: ', err)
        }
        
        
    };

    return (
        <>
            <h1 className="text-center text-3xl font-thin text-pink-400">Registered <span className="text-3xl text-pink-400">Users</span></h1>

            <div>
                <ul>
                    {users.map((user, index) => (
                        <li key={index} className="mt-2 p-4 border-b border-white">
                            {index + 1}. <span className="mx-3 p-2 bg-yellow-500 text-gray-900">{user.fullname}</span> |<span className="mx-5 p-2 bg-green-300 text-gray-900">{user.email}</span> 

                            <button onClick={() => deleteHandler(user._id)} className="mx-10 px-2 py-2 rounded bg-pink-300 text-gray-900">Delete</button>
                        </li>
                    ))}
                </ul>
            </div>

        </>
    )
}

export default AllUsers