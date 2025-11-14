//authenticate the user when ever add/get cart data

import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {
    //user token from header
    const { token } = req.headers;
    if (!token) {
        return res.json({ success: false, message: 'Not Authorized Login Again'})
    }
    try{
        //verify token
        const token_decoded = jwt.verify(token, process.env.JWT_SECRET);
        //save userId from id passes with token
        req.body.userId= token_decoded.id
        next()
    }
    catch(error){
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export default authUser;