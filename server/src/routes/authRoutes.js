import express from "express";
import { 
  registerUser, 
  loginUser, 
  getAllUsers, 
  changePassword,
  deleteUser
} from "../controllers/authController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// 1. Registration (Admin Only)
router.post("/register", protect, admin, registerUser);

// 2. Login (Public)
router.post("/login", loginUser);

// 3. User Profile (Any logged in user)
router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});

// 4. View All Staff (Admin Only) - MOVED OUTSIDE of /profile
router.get("/users", protect, admin, getAllUsers);

// 5. Change Password (For first-time login flow)
router.put("/change-password", protect, changePassword);

router.delete("/users/:id", protect, admin, deleteUser);

export default router;


