
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  phone: {
    type: String,
    default: ""
  },
  role: {
    type: String,
    enum: [
      "citizen",
      "isibo_leader",
      "cell_leader",
      "sector_leader",
      "district_leader",
      "super_admin"
    ],
    default: "citizen"
  },
  approved: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
