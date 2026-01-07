import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";  
import complaintRoutes from "./routes/complaintRoutes.js";


const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "Complaint Management API",
  });
});

export default app;
