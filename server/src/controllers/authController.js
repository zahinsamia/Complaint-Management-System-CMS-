import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Register new user (By Admin)
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    // Ensure we capture the ID of the admin who is logged in
    const user = await User.create({ 
      name, 
      email, 
      password, 
      role,
      registeredBy: req.user._id, 
      mustChangePassword: true 
    });

    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        // CRITICAL: You must add this line!
        mustChangePassword: user.mustChangePassword, 
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Get all users for audit log
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .populate("registeredBy", "name") // Fills ID with Name
      .select("-password")
      .sort({ createdAt: -1 }); // Newest staff at the top
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update password (First login)
export const changePassword = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.password = req.body.newPassword;
    user.mustChangePassword = false; // Clear the flag
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Delete a user
// @route   DELETE /api/auth/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      // Prevent deleting the last admin or yourself
      if (user.role === 'admin' && user._id.toString() === req.user._id.toString()) {
        return res.status(400).json({ message: "You cannot delete your own admin account" });
      }
      
      await User.findByIdAndDelete(req.params.id);
      res.json({ message: "User removed successfully" });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};