const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../.env") });
const { default: mongoose } = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
    }
};

module.exports = connectDb;