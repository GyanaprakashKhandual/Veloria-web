import mongoose from "mongoose";

const connectDB = async (req, res) => {

    try {
        
        const connection = await mongoose.connect(process.env.MONGO_URI);
        
    } catch (error) {
        
    }
}