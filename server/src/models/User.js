import mongoose from "mongoose";
import bcrypt from "bcryptjs";




const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, "Please add a name"] },
        email: { type: String, required: [true, "Please add an email"], unique: true, lowercase: true },
        password: { type: String, required: [true, "Please add a password"] },
        role: { type: String, enum: ["admin", "staff"], default: "staff" },
        mustChangePassword: {
            type: Boolean,
            default: true // New users must change password by default
        },
        // NEW FIELD: Reference to the Admin who created this account
        registeredBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false, // Optional because the first admin won't have a creator
        },
    },
    { timestamps: true }
);

// Encrypt password using bcrypt before saving
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare entered password with hashed password in DB
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;