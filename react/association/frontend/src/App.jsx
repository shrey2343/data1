import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3000";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [postForm, setPostForm] = useState({ title: "", content: "", userId: "" });
  const [showPostsFor, setShowPostsFor] = useState(null);

  const loadUsers = async () => {
    const res = await axios.get(`${API}/users`);
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const addUser = async () => {
    await axios.post(`${API}/users`, form);
    setForm({ name: "", email: "" });
    loadUsers();
  };

  const addPost = async () => {
    await axios.post(`${API}/posts`, postForm);
    setPostForm({ title: "", content: "", userId: "" });
    loadUsers();
  };

  const deleteUser = async (userId) => {
    await axios.delete(`${API}/users/${userId}`);
    loadUsers();
  };

  const deletePost = async (postId) => {
    await axios.delete(`${API}/posts/${postId}`);
    loadUsers();
  };

  return (
    <div>
      <h2>User & Posts App</h2>

      <div>
        <h3>Add User</h3>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <br />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <br />
        <button onClick={addUser}>Add User</button>
      </div>

      <div>
        <h3>Add Post</h3>
        <input
          placeholder="Title"
          value={postForm.title}
          onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
        />
        <br />
        <input
          placeholder="Content"
          value={postForm.content}
          onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
        />
        <br />
        <select
          value={postForm.userId}
          onChange={(e) => setPostForm({ ...postForm, userId: e.target.value })}
        >
          <option value="">Select User</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
        <br />
        <button onClick={addPost}>Add Post</button>
      </div>

      <div>
        <h3>Users</h3>
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <div>
                {user.name} ({user.email}){" "}
                <button onClick={() => setShowPostsFor(user.id)}>View Posts</button>
                <button onClick={() => deleteUser(user.id)}>Delete User</button>
              </div>

              {showPostsFor === user.id && (
                <div>
                  {user.posts && user.posts.length > 0 ? (
                    <ul>
                      {user.posts.map((post) => (
                        <li key={post.id}>
                          <strong>{post.title}</strong>: {post.content}{" "}
                          <button onClick={() => deletePost(post.id)}>Delete Post</button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No posts found.</p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
