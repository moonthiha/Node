import { Schema } from "mongoose";
import mongoose  from "mongoose";


const postSchema = new Schema({
    title : {type:String},
    description : {type:String},
    comments : [
        {
            type : Schema.Types.ObjectId,
            ref : "Comment"
        }
    ],
},{timeStmps : true});


export const Post = mongoose.model("Post",postSchema);