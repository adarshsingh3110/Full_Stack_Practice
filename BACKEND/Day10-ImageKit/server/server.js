import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/db.config.js";



app.listen(3000, () => {
  console.log("Server is running");
});

await connectDB();