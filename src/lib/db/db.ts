import mongoose from "mongoose";

let isConnected = false; // Track the connection status

export const connectToDatabase = async () => {
    if (isConnected) {  
        console.log("Already connected to the database.");
        return; // If already connected, exit the function
    }   
    if (!process.env.MONGODB_URL) {
        throw new Error("MONGODB_URL is not defined in the environment variables.");
    }
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        isConnected = true;
        console.log("Connected to the database.");
    } catch (error) {
        console.error("Error connecting to the database:", error);
        throw new Error("Failed to connect to the database.");
    }
};