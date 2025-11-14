import mongoose from "mongoose";

//items: product data that we ordered
//address: address of user
//status: by defalt placed 
//payment : yes or no- by default it is false
const orderSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: { type: Array, required: true },
    amount: { type: Number, required: true },
    address: { type: Object, required: true},
    status: { type: String, required: true, default: 'Order Placed' },
    paymentMethod: { type: String, required: true },
    payment: { type: Boolean, required: true, default: false},
    date: { type: Number, required: true }
})

const orderModel = mongoose.models.order || mongoose.model('order', orderSchema)
export default orderModel;