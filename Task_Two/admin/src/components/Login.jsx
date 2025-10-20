import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { backendUrl } from '../App';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom'; // Import useNavigate


const Login = ({setToken}) => {
  const [email, setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate()
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault()
      const response = await axios.post(backendUrl+ '/api/user/admin', {email, password}) 
      // console.log(response)
      if(response.data.success){
        setToken(response.data.token)
        localStorage.setItem('token', response.data.token)
        navigate('/list'); 
    } else {
      toast.error(response.data.message)
    }
      
    } catch (error) {
      console.log(error)
      toast.error(error.message)

      
    }
  }

  useEffect(()=>{
    if(localStorage.getItem('token')){
      setToken(localStorage.getItem('token'))
    }
  },[])
  return (
    <div className='flex items-center justify-center min-h-screen w-full'>
      <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
        <h1 className='text-2xl font-bold mb-4 bg-pink-500 p-2 rounded-2xl text-center text-white'>Ahaana Admin Panel</h1>
        <form onSubmit={onSubmitHandler}>
          <div className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Email Address</p>
            <input onChange={(e)=>setEmail(e.target.value)} 
            value={email}
            className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="email" placeholder='your@gmail.com' required/>
          </div>
          <div  className='mb-3 min-w-72'>
            <p className='text-sm font-medium text-gray-700 mb-2'>Password</p>
            <input onChange={(e)=>setPassword(e.target.value)} value={password}  className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none' type="password" placeholder='Enter your password' required/>
          </div>
          <button className='mt-2 w-full py-2 px-4 rounded-md text-white bg-pink-500' type='submit'>Login</button>
        </form>
      </div>
      
    </div>
  )
}

export default Login
