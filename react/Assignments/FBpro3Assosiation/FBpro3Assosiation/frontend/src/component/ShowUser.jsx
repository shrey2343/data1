import React, { useEffect, useState } from "react";
import api from "../api";

function ShowUser() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await api.get("/user/getuser");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-white mb-8">
        👥 Users with Profiles and Posts
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-gray-800 text-gray-100 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <h2 className="text-2xl font-semibold mb-1">{user.name}</h2>
            <p className="text-sm text-gray-300 mb-3">📧 {user.email}</p>

            {user.Profile ? (
              <div className="mt-4 border-t border-gray-700 pt-3">
                <h3 className="text-lg font-medium text-yellow-400 mb-1">
                  👤 Profile
                </h3>
                <p className="text-gray-200">
                  <strong>Bio:</strong> {user.Profile.bio || "N/A"}
                </p>
                <p className="text-gray-200">
                  <strong>Age:</strong> {user.Profile.age || "N/A"}
                </p>
              </div>
            ) : (
              <p className="text-sm text-gray-400 mt-4">
                No profile available.
              </p>
            )}

            {user.Posts && user.Posts.length > 0 ? (
              <div className="mt-4 border-t border-gray-700 pt-3">
                <h3 className="text-lg font-medium text-green-400 mb-1">
                  📝 Posts
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-200">
                  {user.Posts.map((post) => (
                    <li key={post.id}>
                      <strong>{post.title}</strong>: {post.content}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-sm text-gray-400 mt-4">No posts available.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShowUser;
