const { default: mongoose } = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://adarshkumarsingh3110_db_user:IEEJpO4vXrUr43Pl@cluster0.exrq5sl.mongodb.net/"
        );
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
    }
};

module.exports = connectDb;