import Complaint from "../models/Complaint.js";

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private
export const createComplaint = async (req, res) => {
  const { customerName, customerEmail, subject, description, category, priority } = req.body;

  try {
    const complaint = await Complaint.create({
      customerName,
      customerEmail,
      subject,
      description,
      category,
      priority,
      createdBy: req.user._id, // Set from the protect middleware
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
export const getComplaints = async (req, res) => {
  try {
    let complaints;

    // Admin sees everything; Staff sees only what is assigned to them
    if (req.user.role === "admin") {
      complaints = await Complaint.find({}).populate("assignedTo", "name email");
    } else {
      complaints = await Complaint.find({ assignedTo: req.user._id });
    }

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Assign complaint to staff
// @route   PUT /api/complaints/:id/assign
// @access  Private/Admin
export const assignComplaint = async (req, res) => {
  const { staffId } = req.body;

  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // Update the assignment and status
    complaint.assignedTo = staffId;
    complaint.status = "In Progress";

    const updatedComplaint = await complaint.save();
    
    // Optional: Populate staff info for the response
    const populatedComplaint = await updatedComplaint.populate("assignedTo", "name email");

    res.json(populatedComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Update complaint status
// @route   PUT /api/complaints/:id/status
// @access  Private
export const updateComplaintStatus = async (req, res) => {
  const { status } = req.body;

  // Validate status against allowed enums
  const allowedStatuses = ["Open", "In Progress", "Resolved"];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // Security Check: Only the assigned staff member or an Admin can update status
    const isAssignedStaff = complaint.assignedTo?.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isAssignedStaff && !isAdmin) {
      return res.status(403).json({ message: "Not authorized to update this complaint" });
    }

    complaint.status = status;
    const updatedComplaint = await complaint.save();

    res.json(updatedComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};