//4.. route for user
import express from 'express'
import { loginUser, registerUser, adminLogin } from '../controllers/userController.js'

const userRouter = express.Router();

//need to add some info so "post"
userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.post('/admin', adminLogin)

export default userRouter;