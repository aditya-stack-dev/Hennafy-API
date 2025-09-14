import dotenv from "dotenv";
dotenv.config(); // load env first!

import app from "./app.js";
import connectDB from "./config/database.js";

// connect DB after env is loaded
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
