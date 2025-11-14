import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
const Collection = () => {
  const {products,search,showSearch}= useContext(ShopContext);
  const [showFilter,setShowFilter]= useState(false)
  const  [filterProducts,setFilterProducts]=useState([]);
  const [category,setCategory]=useState([])
  const [subCategory,setSubCategory]=useState([])
  const [sortType, setSortType] = useState('relevant');

  const toggleCategory=(e)=>{
    // category has men,women,kids,,,,,if event->target->value is men------>filter out that event
    if(category.includes(e.target.value)){
      //toggle if already selected
      setCategory(prev=> prev.filter(item=> item!== e.target.value))
    }

    //not avaiable in catgory array-> insert the new entry using spread operator
    else{
      setCategory(prev=> [...prev,e.target.value])
    }
  }
 const toggleSubCategory=(e)=>{
   
    if(subCategory.includes(e.target.value)){
      //toggle if already selected
      setSubCategory(prev=> prev.filter(item=> item!== e.target.value))
    }

    //not avaiable in subcatgory array-> insert the new entry using spread operator
    else{
      setSubCategory(prev=> [...prev,e.target.value])
    }
 }

//  apply filter : copy of all products array-> slected any category-> check for individual item-> men/women/kids filter
 const applyFilter=()=>{
  // for forst time page load ->this productcopy will be created and saved using setFilterProduct
  let productsCopy=products.slice();

  // if showsearch true, there is text in search-> fliter item that includes state variable search
   if(showSearch && search){
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

  if(category.length > 0){
    productsCopy= productsCopy.filter(item=> category.includes(item.category))
  }
  if(subCategory.length>0){
    productsCopy=productsCopy.filter(item=>subCategory.includes(item.subCategory))
  }
  setFilterProducts(productsCopy)
 }

 //sort product
 
  const sortProduct = () => {
    let fpCopy = filterProducts.slice();
    switch (sortType){ //in select tag, value is given low-high,high-low,relevant - which are sort type
      case 'low-high':
        setFilterProducts(fpCopy.sort((a,b)=>(a.price-b.price)));
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a,b)=>(b.price-a.price)));
        break;
      default:
        applyFilter();
        break;
    }
  }



//if category,subcategory,search,showsearch selected, invoke this
useEffect(()=>{
  applyFilter();
},[category,subCategory,search,showSearch,products])

//if sorttype is invoked
useEffect(()=>{
    sortProduct();
  }, sortType)

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* filter options :category & sun-category filter*/}
      <div className='min-w-60'>
        <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          {/* filters will be hidden in small screen , dynamic css , click on arrow to show filters*/}
          <img src={assets.dropdown_icon} className={`h-3 sm:hidden ${showFilter ? 'rotate-90': '' }`} />
        </p>
        {/* CATEGORY FILTER--dynamic classname: updated using stste variable */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter? '':'hidden'} sm:block`} >
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light tet-gray-700'>
              <p className='flex gap-2'>
                <input type="checkbox" className='w-3' value={'Men'}  onChange={toggleCategory}/> Men

              </p>
              <p className='flex gap-2'>
                <input type="checkbox" className='w-3' value={'Women'} onChange={toggleCategory}/> Women

              </p>
              <p className='flex gap-2'>
                <input type="checkbox" className='w-3' value={'Kids'} onChange={toggleCategory}/> Kids

              </p>
          </div>
        </div>

        {/* sub category filter*/}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter? '':'hidden'} sm:block`} >
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light tet-gray-700'>
              <p className='flex gap-2'>
                <input type="checkbox" className='w-3' value={'Topwear'}  onChange={toggleSubCategory}/> Topwear

              </p>
              <p className='flex gap-2'>
                <input type="checkbox" className='w-3' value={'Bottomwear'}  onChange={toggleSubCategory}/> Bottomwear

              </p>
              <p className='flex gap-2'>
                <input type="checkbox" className='w-3' value={'Winterwear'} onChange={toggleSubCategory} /> Winterwear

              </p>
          </div>
        </div>
      </div>

      {/* rigth side */}
      <div className='flex-1'>
        <div className='flex justify-between text-bas sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'}/>
          {/* product sort */}
          <select onChange={(e)=>setSortType(e.target.value)}  className="border-2 border-gray-300 text-sm px-2" >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* map products :wthout logic all the products will be displayed*/}

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item,index)=>(
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.images} />
            ))
          }
        </div>


      </div>
    </div>
  ) 
}

export default Collection

//2.05