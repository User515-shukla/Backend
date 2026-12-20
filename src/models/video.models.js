import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema= new Schema(
    {
        videofile:{
            type:String, // cloudinary url
            required:true
        },
        thumbnail:{
            type:String, // cloudinary url
            required:true
        },
        title:{
            type:String, // cloudinary url
            required:true
        },
        description:{
            type:String, 
            required:true
        },
        duration:{
            type:Number, // cloudinary url
            required:true
        },
        views:{
            type:Number,
            default:0
        },
        likes:[
            {
                type:Schema.Types.ObjectId,
                ref:"User"
            }
        ],
        dislikes:[
            {
                type:Schema.Types.ObjectId,
                ref:"User"
            }    
        ],
        isPublished:{
            type:Boolean,
            default:false
        },
        owner:{
            type:Schema.Types.ObjectId,
            ref:"User"
        },
    },
    {
        timestamps:true
    }
)
videoSchema.plugin(mongooseAggregatePaginate) // ye line se ham aggreation query me pagination ka use kar sakte hai
export const Video = mongoose.model("Video",videoSchema)