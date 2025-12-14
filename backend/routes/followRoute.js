const express = require("express");
const router = express.Router();
const {
  followUser,
  acceptFollowRequest,
  getFollowRequests,
} = require("../controllers/followController");
const protect = require("../middleWares/authMiddleware");

router.post("/follow", protect, followUser);
router.post("/accept-request", protect, acceptFollowRequest);
router.get("/requests", protect, getFollowRequests);

module.exports = router;
