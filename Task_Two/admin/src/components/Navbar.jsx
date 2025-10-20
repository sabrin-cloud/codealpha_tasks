import React from "react"
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'


const Navbar = ({setToken}) => {
  

  const navigate = useNavigate();
  
  const Logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    
  };

  return (
    <div className="flex items-center py-2 px-[4%] justify-between">
  {/* Logo Section */}
  {/* <img className="w-[max(10%,80px)]" src={assets.logo} alt="logo" /> */}
  <h1 className="bg-pink-500 p-2 text-white text-2xl rounded -ml-3">Ahaana Collection</h1>


  {/* Logout Button */}
  <button
    onClick={Logout}
    className="bg-pink-500 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm"
  >
    Logout
  </button>
</div>

  )
}

export default Navbar
