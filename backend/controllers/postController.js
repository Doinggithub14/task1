const asyncHandler = require("express-async-handler");
const Post = require("../models/postModel");
const User = require("../models/userModel");

// Create a new post
const createPost = asyncHandler(async (req, res) => {
  const { imageUrl, caption } = req.body;
  const userId = req.user._id;

  if (!imageUrl) {
    res.status(400);
    throw new Error("Image URL is required");
  }

  const post = await Post.create({
    userId,
    imageUrl,
    caption,
  });

  if (post) {
    res.status(201).json({
      _id: post._id,
      userId: post.userId,
      imageUrl: post.imageUrl,
      caption: post.caption,
      likes: post.likes,
      comments: post.comments,
      createdAt: post.createdAt,
    });
  } else {
    res.status(400);
    throw new Error("Invalid post data");
  }
});

// Like a post
const likePost = asyncHandler(async (req, res) => {
  const { postId } = req.body;
  const userId = req.user._id;

  const post = await Post.findById(postId);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  // Check if user already liked the post
  const alreadyLiked = post.likes.includes(userId);

  if (alreadyLiked) {
    // Unlike
    post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
  } else {
    // Like
    post.likes.push(userId);
  }

  await post.save();

  res.status(200).json({
    likes: post.likes,
    liked: !alreadyLiked,
  });
});

// Add comment
const addComment = asyncHandler(async (req, res) => {
  const { postId, text } = req.body;
  const userId = req.user._id;

  if (!text || text.trim() === "") {
    res.status(400);
    throw new Error("Comment text is required");
  }

  const post = await Post.findById(postId);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  const comment = {
    userId,
    text: text.trim(),
  };

  post.comments.push(comment);
  await post.save();

  res.status(201).json({
    comment: comment,
  });
});

// Get feed (posts from users you follow)
const getFeed = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  // Get user's following list
  const user = await User.findById(userId).select("followingId");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // Include your own posts in the feed
  const followingIds = [...user.followingId, userId];

  const posts = await Post.find({ userId: { $in: followingIds } })
    .populate("userId", "name userName ppLink")
    .populate("likes", "name userName ppLink")
    .populate("comments.userId", "name userName ppLink")
    .sort({ createdAt: -1 })
    .limit(20);

  res.status(200).json(posts);
});

// Get user's posts
const getUserPosts = asyncHandler(async (req, res) => {
  const { username } = req.params;

  const user = await User.findOne({ userName: username });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const posts = await Post.find({ userId: user._id })
    .populate("userId", "name userName ppLink")
    .populate("likes", "name userName ppLink")
    .populate("comments.userId", "name userName ppLink")
    .sort({ createdAt: -1 });

  res.status(200).json(posts);
});

module.exports = {
  createPost,
  likePost,
  addComment,
  getFeed,
  getUserPosts,
};
