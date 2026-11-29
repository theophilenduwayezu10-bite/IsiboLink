
import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: "General"
  },
  author: {
    type: String,
    default: "IsiboLink Admin"
  },
  location: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    enum: ["draft", "published"],
    default: "published"
  },
  publishedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model(
  "Announcement",
  announcementSchema
);
