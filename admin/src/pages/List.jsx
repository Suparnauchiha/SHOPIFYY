import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl, currency } from '../App'
import {toast} from 'react-toastify'

//add product one by one
const List = ({token}) => {
  //data from the api -> store in state variable
  const [list,setList]=useState([])

  const fetchList= async()=>{
    try{
        const response= await axios.get(backendUrl+ 'api/product/list');
        //store the response
         if(response.data.success){
         
        setList(response.data.products) //store the list of data saved in db
      }
      else{
        toast.error(response.data.message)
      }
    }catch(error){
      console.log(error)
      toast.error(response.data.message)

    }
  }
//using the id remove the product from db
const removeProduct=async(id)=>{
  try{
    //call api
    const response = await axios.post(
        backendUrl + 'api/product/remove',
        { id },
        { headers: { token } }
      );
      //if delete suceessful -> call the function again to reload
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
    }

  }


  //run the above func when page reloaded
  useEffect(()=>{
    fetchList()
  },[])
  return (
    <>
      <p className='mb-2'>All Products List</p>
      <div className='flex flex-col gap-2'>
        {/*--------List Table Title */}
        {/* medium & above- show this part as grid */}
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className='text-center'>Action</b>
        </div>

        {/* Product List--------- */}
        {
          list.map((item, index) => (
            // items shown in grid column
            <div className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm' key={index}>
              {/* image,name,category,price and action buuton */}
              <img className='w-12' src={item.images?.[0] || 'default-image-url'} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{currency}{item.price}</p>
              {/* onclick on close, remove product */}
              <p onClick={()=> removeProduct(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default List