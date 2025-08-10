import React, { useState } from "react";
import api from "../api.js";

function ProfileForm() {
  const [profile, setProfile] = useState({
    bio: "",
    age: "",
    userId: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/profile", profile);
      console.log(res);
      setProfile({ bio: "", age: "", userId: "" });
    } catch (err) {
      console.error("Error submitting profile:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 text-gray-100 p-8 rounded-xl w-full max-w-md shadow-lg">
        <h2 className="text-2xl font-semibold text-center text-white mb-6">
          👤 Create Profile
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-300">Bio</label>
            <input
              type="text"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter bio"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Age</label>
            <input
              type="number"
              value={profile.age}
              onChange={(e) => setProfile({ ...profile, age: e.target.value })}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter age"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">User ID</label>
            <input
              type="text"
              value={profile.userId}
              onChange={(e) =>
                setProfile({ ...profile, userId: e.target.value })
              }
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter user ID"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfileForm;
