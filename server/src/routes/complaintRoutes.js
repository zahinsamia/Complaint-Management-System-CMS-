import express from "express";
import {
    createComplaint,
    getComplaints, assignComplaint, updateComplaintStatus
} from "../controllers/complaintController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// All complaint routes are protected
router.route("/")
    .post(protect, createComplaint)
    .get(protect, getComplaints);

//Admin-only assignment route
router.put("/:id/assign", protect, admin, assignComplaint);

//Status update route
router.put("/:id/status", protect, updateComplaintStatus);
export default router;