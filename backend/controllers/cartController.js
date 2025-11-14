//after login all cart detailes will be saved
import userModel from "../models/userModel.js";

 
// add products to user cart
const addToCart = async (req, res) => {
    try{
        //userid - from token_decode, itemid & size from product
        const { userId, itemId, size } = req.body;
        //find the user by id 
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;
        //if in  cart we have tht item?
        if(cartData[itemId]){
            //size is avaible -- product is selected with size xl
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1;
            }
            
            else{
                cartData[itemId][size] = 1;
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        //pass userId,then object
        await userModel.findByIdAndUpdate(userId, {cartData})
        res.json({success: true, message: "Product added to cart successfully"});
    }
    catch(error){
        console.log(error)
        res.json({success: false, message: error.message});
    }
}


// update user cart
const updateCart = async (req, res) => {
    try{

        const { userId, itemId, size, quantity } = req.body
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        //update prod's quatity in cart data
        cartData[itemId][size] = quantity
        //save in db
        await userModel.findByIdAndUpdate(userId, {cartData})
        res.json({success: true, message: "Cart updated successfully"});
    }
    catch(error){
        console.log(error)
        res.json({success: false, message: error.message});
    }
}

// get user cart
const getUserCart = async (req, res) => {
    try{
        const { userId } = req.body;
        
        const userData = await userModel.findById(userId);
         if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }

        let cartData = await userData.cartData ;
        res.json({success: true, cartData});
    }
    catch(error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

export { addToCart, updateCart, getUserCart }

//9.59