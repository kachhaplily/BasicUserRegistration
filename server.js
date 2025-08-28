import dotenv from "dotenv";
import express from "express";
import connectDb from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
const PORT = process.env.PORT || 5000;

dotenv.config();
const app = express();
app.use(express.json());
connectDb();

app.use("/api/user", userRoutes);
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
