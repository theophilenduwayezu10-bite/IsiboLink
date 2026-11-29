
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    image: {
      type: String,
      default: ""
    },
    category: {
      type: String,
      default: "Community"
    },
    organizer: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
