import mongoose, { connect } from "mongoose";


export const ConnectMongoDb = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");


    }catch(err){
        console.log("DB COnnection Error:",err);
        
    }
}


