import mongoose from "mongoose"

const userSchema = new mongoose.Schema ({
    provider : { type : String , enum : ["google", "github","local"],  required:true},
    providerId : { type : String , required : true},
    name : { type : String},
    email : { type : String},
    photo : { type : String},
    role : { type : String , enum : ["user", "admin"] , default : "user"},
    passwordHash : { type : String},
}, { timestamps : true});

export default mongoose.model("User", userSchema);

//  " user " is normal access
// " admin " is privileged access

