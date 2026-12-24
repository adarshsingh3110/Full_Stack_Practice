import mongoose from "mongoose";
import dotenv, { configDotenv } from 'dotenv'
dotenv.config()
const connectDB = async ()=>{
    try{
         await mongoose.connect(process.env.MONGO_URI)
   console.log("mongodb is connected")
    } catch (error){
        console.log(error.message);
    }
}
export default connectDB;