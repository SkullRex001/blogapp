import mongoose from "mongoose"

const connectDB = async () => {
    mongoose.connection.on('connected', ()=> console.log ("Database Connected"))
    try {
        await mongoose.connect (`${process.env.MONGODB_URI}/Blogappie`)
    } catch (error) {
        console.log(error.message);
    }
}

export default connectDB ;