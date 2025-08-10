import React, { useState } from "react";
import api from "../api.js";

function PostForm() {
  const [post, setPost] = useState({
    title: "",
    content: "",
    userId: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/post", post);
      console.log(res);
      setPost({
        title: "",
        content: "",
        userId: "",
      });
    } catch (err) {
      console.error("Error submitting post:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 text-gray-100 p-8 rounded-xl w-full max-w-md shadow-lg">
        <h2 className="text-2xl font-semibold text-center text-white mb-6">
          📝 Create New Post
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-300">Title</label>
            <input
              type="text"
              value={post.title}
              onChange={(e) => setPost({ ...post, title: e.target.value })}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter post title"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Content</label>
            <input
              type="text"
              value={post.content}
              onChange={(e) => setPost({ ...post, content: e.target.value })}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter post content"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">User ID</label>
            <input
              type="text"
              value={post.userId}
              onChange={(e) => setPost({ ...post, userId: e.target.value })}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter user ID"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostForm;
