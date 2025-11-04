import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import crudRoutes from './routes/crudRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES ✅ perbaikan penting
app.use("/api/auth", authRoutes);
app.use("/api", crudRoutes);

app.get("/", (req, res) => {
  res.send("Backend API is running");
});

app.listen(process.env.PORT, () => {
  console.log("✅ Server running on port", process.env.PORT);
});
