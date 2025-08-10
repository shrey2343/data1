import React, { useState } from 'react';
import api from '../api.js';

function UserForm() {
  const [userForm, setUserForm] = useState({
    name: "",
    email: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/user", userForm);
      console.log(res);
      setUserForm({ name: "", email: "" });
    } catch (err) {
      console.error("Error submitting user:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 text-gray-100 p-8 rounded-xl w-full max-w-md shadow-lg">
        <h2 className="text-2xl font-semibold text-center text-white mb-6">
          🧑 Create User
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-300">Name</label>
            <input
              type="text"
              value={userForm.name}
              onChange={(e) =>
                setUserForm({ ...userForm, name: e.target.value })
              }
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Email</label>
            <input
              type="email"
              value={userForm.email}
              onChange={(e) =>
                setUserForm({ ...userForm, email: e.target.value })
              }
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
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

export default UserForm;
