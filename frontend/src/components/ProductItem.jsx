// multiple products in latest collection component
import React, { useContext } from 'react'

import {Link} from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
const ProductItem = ({id,image,name,price}) => {
    const {currency}= useContext(ShopContext);

    // Ensure `image` is an array and has at least one element
  const productImage = Array.isArray(image) && image.length > 0 ? image[0] : "placeholder.jpg";


  return (
    // repective to the product id ,a new page will be opened
    <Link className='text-gray-700 cursor-pointer' to={`/product/${id}`}>
        <div className='overflow-hidden'>
            <img className='hover:scale-110 transition ease-in-out' src={productImage} alt={name || "Product"} />

        </div>
        <p className='pt-3 pb-1 text-sm'>{name}</p>
        <p className='text-sm font-medium'>{currency}{price}</p>
    </Link>
  )
}

export default ProductItem

//1.25