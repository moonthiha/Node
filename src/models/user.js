import mongoose  from "mongoose";
import { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const userSchema = new Schema({
    username : {
        type : String, 
        required : true, 
        unique : true, 
        trim : true,
        index : true
    },
    email : {type : String, required : true, unique : true},
    password : {type:String,required : true,min:8,max:16},
    profile_photo : {type:String},
    cover_photo : {type:String},
    refresh_token : {type:String},
    posts : [
        {
            type : Schema.Types.ObjectId,
            ref : "Post"
        }
    ]
},{timestamps : true});

userSchema.pre("save", async function (next){
    if(!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password,10);
    next;
});

userSchema.methods.isPasswordMatch = async function (password) {
    return  bcrypt.compareSync(password,this.password);
};

userSchema.methods.isAccessToken = async function () {
    jwt.sign(
        {
        _id : this._id,
        email : this.email,
        username : this.username
        },
        process.env.ACCESSTOKEN_KEY, {expiresIn : process.env.ACCESSTOEKN_EXPIRE},
    );
};

userSchema.methods.isRefreshToken = async function () {
    jwt.sign(
        {
            _id : this._id
        },
        process.env.REFRESHTOEKN_KEY, {expiresIn : process.env.REFRESHTOKEN_EXPIRE}
    );
};

userSchema.plugin(mongooseAggregatePaginate);

export const User = mongoose.model("User", userSchema);

