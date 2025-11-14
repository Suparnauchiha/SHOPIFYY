// 3.. createmodels for product,user,order
import mongoose from "mongoose";

//in schema there will be objects-- all the below are required for products (like assests folder)
//many sizes can be there so -- Array
const productSchema = new mongoose.Schema({
    name: { type: String, required: true},
    price: { type: Number, required: true},
    description: { type: String, required: true },
    images: { type: Array, required: true }, 
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    sizes: { type: Array, required: true }, 
    bestseller : { type: Boolean},
    date: { type: Number, required: true }
})

//If a Mongoose model named "product" already exists, use it; || otherwise, create a new one using productSchema
const productModel =mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;