import mongoose from "mongoose";

const connectDb = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Mongodb is connected");
    }
    catch(err){
        console.error(err);
        process.exit(1);
    }
} 
export default connectDb;