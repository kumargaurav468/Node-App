const Post = require("../models/post.model");

const createPost = async (postData) => {
  return await Post.create(postData);
};

const getAllPosts = async () => {
  return await Post.getAll();
};

const getPostsById = async (id) => {
  return await Post.findByPk(id);
};

const updatePost = async (id, postData) => {
  const post = await Post.findByPk(id);
  if (!post) {
    return null;
  }
  await Post.update(postData);
  return post;
};

const deletePost = async (id) => {
  const post = await Post.findByPk(id);
  if (!post) {
    return null;
  }
  await post.destroy();
  return post;
};

module.exports = {
  createPost,
  getAllPosts,
  getPostsById,
  updatePost,
  deletePost,
};
