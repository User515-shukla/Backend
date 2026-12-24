import {asyncHandler} from "../utils/async handler.js";
import {apierror} from "../utils/api error.js";
import {User} from "../models/user.models.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js";
import { apiresponse } from "../utils/api response.js";


const registerUser=asyncHandler(async(req,res)=>{
      /* 1. get user details from frontend
         2. validation not empty
         3. check if user already exist name,fullname ,email
         4. check for images and avtar
         5. upload them to cloudinary avtar
         6. create user object - create entry in db
         7. remove password and refresh token field from response
         8. check for user creation
         9. return res */
         
    const {fullname,email,username,password}=req.body
    console.log("email", email);
    if(
        [fullname,email,username,password].some((field)=>
        field?.trim()==="")
    )     
    {
        throw new apierror(400,"All fields are required")
    }
    const existedUser= await User.findOne(
        {
            $or: [{username},{email}]
        }
    )
    if(existedUser){
        throw  new apierror(409,"user with email or username already existed")
    }
    console.log(req.files);
    const avatarlocalpath= req.files?.avatar[0]?.path;
    const coverImagepath= req.files?.coverImage[0]?.path;
    if(!avatarlocalpath){
        throw new apierror(400,"Avtar file is required")
    }
    const avatar= await uploadOnCloudinary(avatarlocalpath)
    const coverImage= await uploadOnCloudinary(coverImagepath)
    if(!avatar){
        throw new apierror(400,"avatar file is required")
    }
    const user= await User.create({
        fullname,
        avatar:avatar.url,
        coverImage:coverImage?.url || "",
        email, 
        password,
        username: username.toLowerCase()
    })
    const createdUser= await User.findById(user._id).select("-password -refreshToken")
    if(!createdUser){
        throw new apierror(500,"something went wrong while registering the user")
    }
    return res.status(201).json(
        new apiresponse(200, createdUser,"user registered successfully")
    )
})
export {registerUser}