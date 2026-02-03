import React, { useEffect, useState } from "react";

const Profile = () => {

  const [user, setUser] = useState({
    name: "",
    email: ""
  });

  useEffect(() => {
    // Later replace with real API call
    // Example:
    // GET /api/users/me

    const dummyUser = {
      name: "Jeevan Reddy",
      email: "jeevan@example.com"
    };

    setUser(dummyUser);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdate = () => {
    // Later connect backend
    console.log("Updated profile :", user);
    alert("Profile updated (console only)");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

        <h2 className="text-2xl font-bold mb-6">
          My Profile
        </h2>

        <div className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              disabled
            />
          </div>

          <button
            onClick={handleUpdate}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Update Profile
          </button>

        </div>

      </div>
    </div>
  );
};

export default Profile;
