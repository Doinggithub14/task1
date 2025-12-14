const express = require("express");
const router = express.Router();
const {
  createPost,
  likePost,
  addComment,
  getFeed,
  getUserPosts,
} = require("../controllers/postController");
const protect = require("../middleWares/authMiddleware");

router.post("/create", protect, createPost);
router.post("/like", protect, likePost);
router.post("/comment", protect, addComment);
router.get("/feed", protect, getFeed);
router.get("/user/:username", protect, getUserPosts);

module.exports = router;
