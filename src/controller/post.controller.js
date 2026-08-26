const postService = require("../service/post.service");

const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const post = await postService.createPost({
      title,
      content,
      userId: req.user.id,
    });
    return res.status(201).json({
      message: "Post Created Successfully",
    });
  } catch (error) {
    console.log("Error in creating post", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await postService.getAllPosts();
    return res.status(200).json({
      message: "Posts Found",
      posts: posts,
    });
  } catch (error) {
    console.log("Error in getting posts", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await postService.getPostById(id);
    if (!post) {
      return res.status(404).json({
        message: "Post Not Found",
      });
    }
    return res.status(200).json({
      message: "Post Found",
      post,
    });
  } catch (error) {
    console.log("Error in creating post", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const post = await postService.updatePost(id, req.user.id, {
      title,
      content,
    });
    if (!post) {
      return res.status(200).json({
        message: "Post not found",
      });
    }
    return res.status(200).json({
      message: "Post updated Successfully",
      post,
    });
  } catch (error) {
    console.log("Error in updating post", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await postService.deletePost(id, req.user.id);
    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }
    return res.status(200).json({
      message: "Post Deleted Successfully",
    });
  } catch (error) {
    console.log("Error in deleting post", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
