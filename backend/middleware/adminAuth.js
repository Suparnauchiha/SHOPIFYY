//those api where we need admin permission
//add- remove products etc

import jwt from 'jsonwebtoken'
//next is the callback func
//t check the token -> if valid then call the next function
const adminAuth = async (req, res, next) => {
    try {
        //from header add the token
        const { token } = req.headers
        if (!token){
            return res.json({success : false, message: "Not Authorized Login Again"})
        }
        //decode the token--verify the token with jwt secrect
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        //token was by with email+password
        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            return res.json({success : false, message: "Not Authorized Login Again"})
        }
        next()
    }
    catch (error){
        console.log(error)
        res.json({ success: false, message: error.message})
    }
}

export default adminAuth