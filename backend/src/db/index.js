import mongoose from "mongoose"
import config from "../config/index.js";

const connectDb = async() => {
    try {
        await mongoose.connect(config.connection_string);
        console.log("Mongodb connected");
        
    } catch (error) {
        console.log("MongoDb connection error", error);
        process.exit(1);
    }
} 
export default connectDb;