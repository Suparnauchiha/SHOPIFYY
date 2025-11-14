//5.. define  userCintroller 
import validator from"validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import userModel from "../models/userModel.js"

//for create token
const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

//route for user login
const loginUser=async(req,res)=>{
     try {
        const { email, password } = req.body;
        //find the email address
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success:false, message: "User doesn't exists"})
        }
        //mathch user's pasword
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success:false, message: "Invalid password" });
        }
        //if matched then create token
        else{
            const token = createToken(user._id);
            res.json({ success: true, token: token });
        }
        
    }
    catch (err) {
        console.error(err);
        res.json({ success: false, message: error.message });
    }
}

//5.58
//route for user registration
const registerUser= async(req,res)=>{
     try {
        const { name, email, password } = req.body;
        // checking usr already exists?
        const exists = await userModel.findOne({email});
        if (exists) {
            return res.json({ success:false, message: "User already exists" });
        }
        // check if the email is valid?
        if(!validator.isEmail(email)){
            return res.json({ success:false, message: "Please enter a valid email" });
        }
        //stromh password:  paswwrod should be > 8
        if(password.length < 8){
            return res.json({ success:false, message: "Please enter a strong password"});
        }

        //hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        //store user data in db 
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });
        //save in db
        const user = await newUser.save();
        //create token: using mongodb genrated id
        const token = createToken(user._id)
        res.json({ success: true, token });

    }
    catch (error){
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

//route for admin
const adminLogin=async(req,res)=>{
    try{
         const { email, password } = req.body;
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            //genarte token with jwt.sign - pass a string and a jwt secret
            const token = jwt.sign(email + password, process.env.JWT_SECRET);
            res.json({ success: true, token });
        }
        else {
            res.json({ success: false, message: "Invalid email or password" });
        }
    }
    catch(error){
        console.log(error);
        res.json({success: false, message: error.message})
    }
    }


export {loginUser,registerUser,adminLogin}
