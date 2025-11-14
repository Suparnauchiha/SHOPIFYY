import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'

const Verify = () => {
     const {backendUrl,navigate,token,setCartItems}=useContext( ShopContext)
     const [seacrhParams,setSearchParams]=useSearchParams()

     //get sucess true or false,, and orderId
     const success= seacrhParams.get('success')
     const orderId=seacrhParams.get('orderId')

     const verifyPayment=async()=>{
        try{
            if(!token){
                return null;
            }
            const response= await axios.post(backendUrl+'/api/order/verifyStripe',{success,orderId},{headers:{token}})

            //cart data clear-> navigate to order page
            if(response.data.success){
                setCartItems({})
                navigate('/orders')
            }else{
                navigate('/cart')
            }
        }
        catch(error){
            console.log(error)
            toast.error(error.message)
        }
     }
     useEffect(()=>{
        verifyPayment()

     },[token])
  return (
    <div>
       
    </div>
  )
}

export default Verify