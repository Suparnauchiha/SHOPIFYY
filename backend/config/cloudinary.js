//2. connect with cloudinary

import {v2 as cloudinary} from 'cloudinary'
// configure cloudinary in a object
const connectCloudinary = async () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_SECRET_KEY,
    })
}

export default connectCloudinary;