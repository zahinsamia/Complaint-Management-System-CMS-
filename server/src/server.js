import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';

// 1. Load environment variables first
dotenv.config();

// 2. Connect to MongoDB
connectDB();

// 3. Mount Routes
// These allow your frontend to communicate with your controllers
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

// 4. Server configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});





// import dotenv from "dotenv";
// import app from "./app.js";
// import connectDB from "./config/db.js";
// import authRoutes from './routes/authRoutes.js';
// import complaintRoutes from './routes/complaintRoutes.js';

// dotenv.config();

// //connect to mongoDB
// connectDB();


// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
