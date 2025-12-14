const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");

// Follow a user
const followUser = asyncHandler(async (req, res) => {
  const { username } = req.body;
  const currentUserId = req.user._id;

  if (!username) {
    res.status(400);
    throw new Error("Username is required");
  }

  // Can't follow yourself
  if (username === req.user.userName) {
    res.status(400);
    throw new Error("You cannot follow yourself");
  }

  const userToFollow = await User.findOne({ userName: username });

  if (!userToFollow) {
    res.status(404);
    throw new Error("User not found");
  }

  const currentUser = await User.findById(currentUserId);

  // Check if already following
  const isFollowing = currentUser.followingId.includes(userToFollow._id);

  if (isFollowing) {
    // Unfollow
    currentUser.followingId = currentUser.followingId.filter(
      (id) => id.toString() !== userToFollow._id.toString()
    );

    userToFollow.followersId = userToFollow.followersId.filter(
      (id) => id.toString() !== currentUserId.toString()
    );
  } else {
    // Follow
    // Check if private account
    if (userToFollow.privateAccount) {
      // Send follow request
      if (!userToFollow.followingRequest.includes(currentUserId)) {
        userToFollow.followingRequest.push(currentUserId);
      }
    } else {
      // Public account - follow directly
      currentUser.followingId.push(userToFollow._id);
      userToFollow.followersId.push(currentUserId);
    }
  }

  await currentUser.save();
  await userToFollow.save();

  res.status(200).json({
    following: !isFollowing && !userToFollow.privateAccount,
    requested: !isFollowing && userToFollow.privateAccount,
    followersCount: userToFollow.followersId.length,
    followingCount: currentUser.followingId.length,
  });
});

// Accept follow request (for private accounts)
const acceptFollowRequest = asyncHandler(async (req, res) => {
  const { username } = req.body;
  const currentUserId = req.user._id;

  const currentUser = await User.findById(currentUserId);
  const requester = await User.findOne({ userName: username });

  if (!requester) {
    res.status(404);
    throw new Error("User not found");
  }

  // Check if request exists
  if (!currentUser.followingRequest.includes(requester._id)) {
    res.status(400);
    throw new Error("No follow request from this user");
  }

  // Remove from requests
  currentUser.followingRequest = currentUser.followingRequest.filter(
    (id) => id.toString() !== requester._id.toString()
  );

  // Add to followers and following
  currentUser.followersId.push(requester._id);
  requester.followingId.push(currentUserId);

  await currentUser.save();
  await requester.save();

  res.status(200).json({
    message: "Follow request accepted",
    followersCount: currentUser.followersId.length,
  });
});

// Get follow requests (for private accounts)
const getFollowRequests = asyncHandler(async (req, res) => {
  const currentUserId = req.user._id;

  const currentUser = await User.findById(currentUserId).populate(
    "followingRequest",
    "name userName ppLink"
  );

  res.status(200).json({
    requests: currentUser.followingRequest,
  });
});

module.exports = {
  followUser,
  acceptFollowRequest,
  getFollowRequests,
};
