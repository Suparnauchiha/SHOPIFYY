// store all data,variable,state variable
import { createContext, useEffect, useState } from "react";
//using context api we can use the products in any coponents
//import { products } from "../assets/assets";
import {toast} from "react-toastify"
import {useNavigate} from "react-router-dom";
import axios from "axios";

export const ShopContext=createContext();

const ShopContextProvider=(props)=>{
    const currency='$';
    const delivery_fee=10;

    //store toke -- for login page
    const [token,setToken]=useState('')

    //backendurl
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const adminUrl=import.meta.env.VITE_ADMIN_URL

    //for search icon funality
    const [search,setSearch]=useState('');
    //true means display search bar
    const [showSearch,setShowSearch]=useState(false)

    //to add to cart: with empty object
    // Initialize cart from localStorage (if guest)
const [cartItems, setCartItems] = useState(() => {
  const stored = localStorage.getItem("cartItems");
  try {
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
});

    //get products from backend
    const [products,setProducts]=useState([])

    const navigate= useNavigate()

    //copy of object-> if catdata has any itemid-> if cartdata has any item id with size-> increse count if same size or inialize count if diff sixe->else add new entry 
    
    const addToCart=async(itemId,size)=>{

        //if no size slected-> send a notification
        if(!size){
            toast.error('Select Product Size');
            return;
        }
        

        let cartData=structuredClone(cartItems);

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size]+= 1;
            }
            else{
                cartData[itemId][size]=1;
            }
        }
        else{
            cartData[itemId]={};
            cartData[itemId][size]=1;
        }
        setCartItems(cartData)
        //check logged in?
         if(token){
            try{
                //send prod's itemid and size
                await axios.post(backendUrl + '/api/cart/add', {itemId, size}, {headers:{token}})
            }
            catch(error){
                console.log(error);
                toast.error(error.message)
            }
        }
        


    }
        


    //get cart count-3.37
    const getCartCount=()=>{

        //for in loop to iterate the items, then iterate product size
         let totalCount = 0;
         //Iterate over product IDs- 1,2 
        for(const items in cartItems){
            //Iterate over sizes for each product-----cartItems["1"] = { "S": 2, "M": 1 }
            for(const item in cartItems[items]){
                try{
                    if(cartItems[items][item] > 0){
                        totalCount += cartItems[items][item]
                    }
                }
                catch(error){
                
                }
            }   
        }
        return totalCount;
    }
    //update or clear the cartData
    //copy of cartItems,,so you don’t modify the original directly.-> changes the quantity for that specific item and size.-> update the cart state-> if logged in user then update in database also
    const updateQuantity= async(itemId,size,quantity)=>{
        let cartData=structuredClone(cartItems);
        cartData[itemId][size]= quantity;
        setCartItems(cartData);
        if(token){
            try{
                await axios.post(backendUrl+ '/api/cart/update',{itemId,size,quantity},{headers:{token}})
            }
            catch(error){
                console.log(error);
                toast.error(error.message)
            }
        }
    }

    //get cart amount
   const getCartAmount = () => {
        let totalAmount = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product)=> product._id === items);
            for(const item in cartItems[items]){
                try{
                    if(cartItems[items][item] > 0){
                        //amount= price* quantity
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                }
                catch (error){

                }
            }
        }
        return totalAmount;
    }



    const getProductsData=async()=>{
        //get product list api
        try{
            const response= await axios.get(backendUrl+ '/api/product/list')
            if(response.data.success){
                console.log(response.data.products)
                setProducts(response.data.products);
            }
            else{
                toast.error(response.data.message)
            }
        }
        catch (error){
            console.log(error)
            toast.error(error.message)
        }
    }
    
    //update the cart of user, even after page load--> run this function on page reload
     const getUserCart = async (token) => {
        try{
            const response = await axios.post(backendUrl + '/api/cart/get', {}, {headers: {token}})
            if(response.data.success){
                setCartItems(response.data.cartData);
            }
        }
        catch (error){
            console.log(error)
            toast.error(error.message)
        }
    }


    useEffect(()=>{
        console.log(cartItems)
    },[cartItems])

    useEffect(()=>{
        getProductsData()
    },[])

    
    


    //with page load ,the token isnot deleted
    useEffect(()=>{
        //if token isnot saved, get it from localstorage
         if(!token && localStorage.getItem('token')){
            setToken(localStorage.getItem('token'))
            getUserCart(localStorage.getItem('token')) //send the token
         }
    },[])


  
    //add variable inside value to ccess from outside
    const value={
        products,currency,delivery_fee,
        search,setSearch,showSearch,setShowSearch,
        cartItems,addToCart,setCartItems,
        getCartCount,updateQuantity,
        getCartAmount,navigate, backendUrl,adminUrl
        ,setToken,token,setProducts,getUserCart
    }


    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

//1.11
export default ShopContextProvider