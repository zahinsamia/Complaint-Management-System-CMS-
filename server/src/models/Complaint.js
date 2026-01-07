import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["Billing", "Delivery", "Product", "Support", "Account", "Refund"],
    },
    priority: {
      type: String,
      required: true,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    status: {
      type: String,
      required: true,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Links to a Staff user
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Links to the Admin/Staff who logged it
    },
  },
  {
    timestamps: true,
  }
);

const Complaint = mongoose.model("Complaint", complaintSchema);
export default Complaint;