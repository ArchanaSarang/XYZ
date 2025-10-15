import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center gap-5 p-5 text-2xl text-pink-400 font-thin'>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/signup'>Register</NavLink>
        {/* <NavLink to='/admin'>Admin</NavLink> */}
    </div>
  )
}

export default Navbar