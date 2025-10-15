
import Navbar from './Components/Navbar'
import Mainroutes from './routes/Mainroutes'
// import env from 'react-dotenv'

function App() {

  // console.log("API URL:", env.REACT_APP_API_URL);

  return (
    // <div className="w-screen h-screen flex flex-column justify-center items-center bg-gray-900 text-white font-thin text-xl p-10">
      <div className='w-screen h-screen bg-gray-900 text-white'>
      <Navbar/>
      <Mainroutes/>
      {/* <h1>Hello {env.NAME}</h1> */}
      {/* <UsersList/> */}
      {/* <Login/> */}
    </div>
  )
}

export default App
