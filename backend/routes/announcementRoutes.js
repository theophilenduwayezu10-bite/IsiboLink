
import express from "express";

const router = express.Router();

// Get all announcements
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Announcements retrieved successfully",
    data: []
  });
});

// Create announcement
router.post("/", (req, res) => {
  res.status(201).json({
    success: true,
    message: "Announcement route is working",
    data: req.body
  });
});

export default router;
