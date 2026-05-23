import express from "express";
import { config } from "dotenv";
import connectDB from "./config/db_connection.js";
import userRoutes from "./routes/user.js";

config();

const app = express();

app.use(express.json());

// Database Connection
connectDB();

// routes
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
