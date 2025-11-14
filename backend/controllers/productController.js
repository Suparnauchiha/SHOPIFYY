//7..to add,remove,get  product detaies
import {v2 as cloudinary} from "cloudinary"
import productModel from "../models/productModel.js"


//to add a product we will use multer middleware -> if we sendany file as formdata, that file will be parsed using multer

//add product in db
const addProduct=async(req,res)=>{
    try{
        const {name,description,price,category,subCategory,sizes,bestseller}= req.body;

        //if image is available && get that image
        const image1= req.files.image1 && req.files.image1?.[0];
        const image2= req.files.image2 && req.files.image2?.[0];
        const image3= req.files.image3 && req.files.image3?.[0];
        const image4= req.files.image4 && req.files.image4?.[0];

        //store the image url which are not undefied--> check item must not undefined
        const images=[image1,image2,image3,image4].filter((item)=> item !== undefined)

        // Upload images to Cloudinary-- 
        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                //give path, resouce type image
                let result = await cloudinary.uploader.upload(item.path, {resource_type:'image'});
                return result.secure_url;
            })
        );

         // ✅ Create product data object
        const productData = {
            name,
            description,
            price: Number(price),//convert dtr to num
            category,
            subCategory,
            sizes: JSON.parse(sizes), //from frontend string -> here string to array using parse
            bestseller: bestseller === "true" ? true:false,//covert in boolern
            images: imagesUrl,
            date: Date.now(),
        };
        console.log(productData)
        
        // Save product in DB- using product model
        const product = new productModel(productData);
        await product.save();
        res.json({ success: true, message: "Product Added" });

    }
    catch(error){
        console.log(error)
        res.json({success:false,message: error.message})
    }
}


//list products-- display product on frontend
const listProducts=async(req,res)=>{
    try{
        const products = await productModel.find({});
        res.json({success:true, products})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message: error.message})
    }
}


//rmove products
const removeProduct=async(req,res)=>{
     try {
        await productModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Product removed"})
    }
    catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//single product info-- need product id

const singleProduct=async(req,res)=>{
     try {
        const { productId } = req.body
        //store the product
        const product = await productModel.findById(productId)
        res.json({success: true, product})
    }
    catch (error){
        console.log(error)
        res.json({success:false, message: error.message})
    }
}

export {listProducts,addProduct,removeProduct,singleProduct}