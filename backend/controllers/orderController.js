import orderModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"
import Stripe from 'stripe'
import razorpay from 'razorpay'

//global variable 
const currency='aud'
const deliveryCharge=10

const currency1='inr'
//gateway initialise
const stripe= new Stripe(process.env.STRIPE_SECRET_KEY)

const razorpayInstance= new razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

//place order using COD method
const placeOrder = async (req, res) => {
    try {
        //token as header, -- items, amount, address in body --> sent by frontend
        const { userId, items, amount, address} = req.body
        //since its cash on deliver-> so payment pending
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }
        //new model created
        const newOrder = new orderModel(orderData)
        await newOrder.save()

        //clear cart data of user-> with empty object
        await userModel.findByIdAndUpdate(userId, {cartData: {}})

        res.json({success: true, message: "Order Placed"})
    }
    catch (error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

// Placing orders using stripe method
const placeOrderStripe = async (req, res) => {
    try{
         const { userId, items, amount, address} = req.body
         //user initialted the payment from--origin-- it is the frontend base url
         const {origin}= req.headers 
         const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "Stripe",
            payment: false,
            date: Date.now()
        }
        //new model created
        const newOrder = new orderModel(orderData)
        await newOrder.save()

        //stripe payment
        const line_items= items.map((item)=>({
            price_data:{
                currency:currency,
                product_data:{
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }))

        line_items.push({
             price_data:{
                currency:currency,
                product_data:{
                    name: 'Delivery Charge'
                },
                unit_amount: deliveryCharge * 100
            },
            quantity:1
        })
        //create new session
        const session=await stripe.checkout.sessions.create({
            success_url:`${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url:`${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode:'payment'

        })
        res.json({success:true,session_url:session.url})

    }catch(error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}
//verify stripe
const verifyStripe= async(req,res)=>{
    const {orderId,success,userId}=req.body;
    try{
        if(success==="true"){
            //payment status 
            await orderModel.findByIdAndUpdate(orderId,{payment:true})
            //clear cart data
            await userModel.findByIdAndUpdate(userId,{cartData:{}})
            res.json({success:true})

        }else{
            //delete the order
            await orderModel.findByIdAndDelete(orderId)
            res.json({success:false})
        }
    }
    catch(error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

// Placing orders using Razorpay method
const placeOrderRazorpay = async (req, res) => {
    try{
        const { userId, items, amount, address} = req.body
         //user initialted the payment from--origin-- it is the frontend base url
         const {origin}= req.headers 
         const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "Razorpay",
            payment: false,
            date: Date.now()
        }
        //new model created
        const newOrder = new orderModel(orderData)
        await newOrder.save()

        const options={
            amount:amount*100,
            currency:currency1.toUpperCase(),
            receipt: newOrder._id.toString()
        }
        await razorpayInstance.orders.create(options,(error,order)=>{
            if(error){
                console.log(error);
                return res.json({success:false,message:error})
            }
            res.json({success:true,order})
        })

    }catch(error){
        console.log(error)
        res.json({success: false, message: error.message})
    }

}

//verify razorpay-- from response after payment we get-> razorpay_order_id,razorpay_payment_id,razorpay_signature
const verifyRazorpay= async(req,res)=>{
    try{
        const {userId,razorpay_order_id}= req.body;

        const orderInfo=await razorpayInstance.orders.fetch(razorpay_order_id)
        //console.log(orderInfo)//we will get orderInfo.status that will indicate payment status, orderId will be in receipt
        if(orderInfo.status === 'paid'){
            //make payment true
            await orderModel.findByIdAndUpdate(orderInfo.receipt,{payment:true})
            //clear cartdata for user
            await userModel.findByIdAndUpdate(userId,{cartData:{}})

            res.json({success:true,message:"payment successful"})
        }else{
            res.json({success:false,message:"payment failed"})
        }
    }catch(error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}



// All orders data for admin panel-> visible after user place order
const allOrders = async (req, res) => {
    try{
        //order fro all users
        const orders = await orderModel.find({})
        res.json({success: true, orders})
    }
    catch(error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

// User order data for frontend
const userOrders = async (req, res) => {
    try{
        const {userId} = req.body
        //userId to find user data
        const orders = await orderModel.find({userId})
        res.json({success: true, orders})
    }
    catch (error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

// Update order status from admin panel
const updateStatus = async (req, res) => {
    try{
        const {orderId, status} = req.body
        //whatever we get from req body ,will updated for the orderId
        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success: true, message: "Order Status Updated"})
    }
    catch (error){
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

export {placeOrder, placeOrderRazorpay, placeOrderStripe, allOrders, updateStatus, userOrders,verifyStripe,verifyRazorpay}