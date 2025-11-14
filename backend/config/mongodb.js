// 1st step-- conect with db

//mongoose package connect with mongodb atlas
import mongoose from 'mongoose'

const connectDB = async() => {
    // mongodb connection
    mongoose.connection.on('connected', ()=>{
        console.log('Connected to MongoDB')
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`)
}

export default connectDB;