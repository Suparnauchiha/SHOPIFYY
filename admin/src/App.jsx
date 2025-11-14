import React, { useEffect, useState } from 'react'
import NavBar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Route,Routes } from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import Login from './components/Login'
 import { ToastContainer} from 'react-toastify';

//backend url 
export const backendUrl=import.meta.env.VITE_BACKEND_URL
export const currency = '$';



const App = () => {
  // if not autheticated? then show login page-- after succesful admin login we get the token
  //in localstorage if token aviable use that or empty string
  const [token,setToken]=useState(localStorage.getItem('token')?localStorage.getItem('token'):''); 

  //use localstroage to store the token
  useEffect(()=>{
    localStorage.setItem('token',token);
  },[token])
  return (

    <div className='bg-gray-50 min-h-screen'>
      <ToastContainer/>
      {
        token=== ''
        ? <Login setToken={setToken} />
        : <>
        <NavBar setToken={setToken}/>
        <hr />
        <div className='flex w-full'>
          <Sidebar/>
          {/* setup route */}
          <div className="flex-1 mx-8 my-8 text-gray-700 text-base">
            <Routes>
              {/* for api call of these - we need to provide token */}
              <Route path='/add' element={<Add token={token}/>} />
              <Route path='/list' element={<List token={token}/>} />
              <Route path='/orders' element={<Orders token={token}/>} />
            </Routes>
          </div>
        </div>
      </>
    
      }
      
    </div>
  )
}

export default App