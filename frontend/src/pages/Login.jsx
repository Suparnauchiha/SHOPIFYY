import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

const Login = () => {
  //4.45
  //state variable for login 
  const [currentState,setCurrentState]=useState('Login');

   const {token, setToken, navigate, backendUrl} = useContext(ShopContext);
   const [name,setName]=useState('')
   const [password,setPassword]=useState('')
   const [email,setEmail]=useState('')

  //prevent reload while submit
  const onSubmitHandler=async(event)=>{
    event.preventDefault();
    try{
      //call sign up api 
      if(currentState === 'Sign Up'){
        //connect with backend url, pass req.body
        const response = await axios.post(backendUrl + '/api/user/register', {name, email, password})
        //we get a token
        if(response.data.success){
          setToken(response.data.token)//store the tokem
          localStorage.setItem('token', response.data.token)
        }
        else{
          toast.error(response.data.message)
        }
      }
      //show login page -> in req body pass email,password
      else{
        const response = await axios.post(backendUrl + '/api/user/login', {email, password})
        if(response.data.success){
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        }
        else{
          toast.error(response.data.message)
        }
      }
    }
    catch (error){
      console.log(error);
      toast.error(error.message)
    }

  }
  useEffect(()=>{
    //if token avaible -- redirect to hoe page
    if(token){
      navigate('/')
    }
  })
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800' >
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      {/* input field */}
      {/* incase of login - hide the name part */}
      {currentState === 'Login' ? '' : <input onChange={(e)=>setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Name' required/>}

        <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800' placeholder='Email' required/>

        <input onChange={(e)=>setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Password'required/>

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot Password?</p>
      

      {/* if login page show sign up page */}
      {
            currentState === 'Login'
            ? <p onClick={()=> setCurrentState('Sign Up')} className='cursor-pointer'>Create account</p>
            : <p onClick={()=> setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
          }
      </div>
      {/* based on current state change the button */}
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  )
}

export default Login