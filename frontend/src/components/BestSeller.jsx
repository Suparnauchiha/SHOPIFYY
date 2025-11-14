import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

    const {products}= useContext(ShopContext)
    //get those data where bestseller property is true-- store using state variable
    const [bestSeller,setBestSeller]=useState([]);
    //filter items which are bestseller+ store in setter

    useEffect(()=>{
        const bestProdct=products.filter((item)=>(item.bestseller));
        setBestSeller(bestProdct.slice(0,5))
    },[products])
  return (
    <div className='my-10'>
        <div className='text-center text-3xl py-8'>
            <Title text1={'BEST' } text2={'SELLERS'} />
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base tet-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi at aliquam consequuntur unde ratione quia sed. Architecto molestias optio porro odio quis, quia eos asperiores quidem maiores nam similique facere.</p>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {
                bestSeller.map((item,index)=>(
                    <ProductItem key={index} id={item._id } name={item.name} image={item.images} price={item.price}/>
                ))
            }
        </div>

    </div>
  )
}

export default BestSeller