//for any user login/sign in

import mongoose from "mongoose";
// with same email id can be used again
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} } //for new user this initiate empty object
}, {minimize: false}) //mongoose neglect emoty object->make this false, Don’t remove empty objects when saving documents to MongoDB.

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel;