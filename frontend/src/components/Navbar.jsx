import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
const Navbar = () => {
  // close navbar in small screen
  const [visible,setVisible]=useState(false);

  //for search functionality : use shopcontext.jsx + searchbar.jsx
  const {setShowSearch,getCartCount,navigate,token,setToken,setCartItems}= useContext(ShopContext)

  const logout=()=>{
    navigate('/login')
    localStorage.removeItem('token')
    //clear token
    setToken('')
    //clear cart
    setCartItems({})
    
  }

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
        {/*click on home icon  */}
        <Link to='/'>
          <img src={assets.logo} className='w-36' />
        </Link>
        

        {/* for small screen this willl be displayed */}
        <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
          {/* all hr tag are hidden ,untill its active */}
          <NavLink to="/" className='flex flex-col items-center gap-1' >
            <p>HOME</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700  hidden' /> 

          </NavLink>
          <NavLink to="/collection" className='flex flex-col items-center gap-1' >
            <p>COLLECTION</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' /> 

          </NavLink>
          <NavLink to="/about" className='flex flex-col items-center gap-1' >
            <p>ABOUT</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' /> 

          </NavLink>
          <NavLink to="/contact" className='flex flex-col items-center gap-1' >
            <p>CONTACT</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' /> 

          </NavLink>
          <NavLink target="_blank" to="https://shopifyy-admin.vercel.app/" className="flex flex-col items-center gap-1 ">
          <a  className="border px-5 text-sm py-1 rounded-full -mt-1">Admin Panel</a>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        </ul>

        {/* rigth side search icon,profile,*/}
        <div className='flex items-center gap-6' >
          {/* click on search icon to make it visible */}
          <Link to='/collection'>
          <img onClick={()=> setShowSearch(true)} src={assets.search_icon} className=' w-5 cursor-pointer' />
          </Link>
          

          <div className='group relative'> {/**parent having class group  */}
            {/* link to the login page */}
            
            <img onClick={()=> token? null :navigate('/login')} className='w-5 cursor-pointer' src={assets.profile_icon} /> 
            {/*build a dropdown menu that appears when you hover over a parent element, only when logged in(token availbe)*/}
           {token && <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                  <p  className='cursor-pointer hover:text-black'>My Profile</p>
                  <p onClick={()=> navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                  <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
              </div>

            </div>}
          </div>


          <Link to='/cart' className='relative'>
            <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
            {/*make a cart icon with a notification badge (the small circle showing the item count) */}
            <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
          </Link>


          {/* “Hide this element on screens ≥ 640px (small and above) , click on the menu icon to make setVisoble true*/}

          <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" />

        </div>

        {/* dynamic classname visible state, sidebar for small screen */}

        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full': 'w-0'}`} >
          <div className='flex flex-col text-gray-600'>
            <div  onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
              <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
              <p>Back</p>
            </div>
            {/* click on home,colection.. to close navbar  */}
            <NavLink onClick={()=>setVisible(false)}  className='py-2 pl-6 border'  to='/' >HOME</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border'  to='/collection' >COLLECTION</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border'  to='/about' >ABOUT</NavLink>
            <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border'  to='/contact' >CONTACT</NavLink>
             </div>
{/* 55 */}
        </div>









    </div>
  )
}

export default Navbar