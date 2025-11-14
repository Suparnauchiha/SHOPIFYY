import express from 'express'
import { addProduct } from '../controllers/productController.js'
import authUser from '../middleware/auth.js'
import {addToCart, updateCart, getUserCart} from '../controllers/cartController.js'

const cartRouter = express.Router()

//endpoint to post cart data to api
cartRouter.post('/get', authUser, getUserCart)

cartRouter.post('/add', authUser, addToCart)

cartRouter.post('/update', authUser, updateCart)

export default cartRouter; 