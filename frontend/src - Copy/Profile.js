import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { userid } = useParams(); // Get userid from URL
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    bio: "",
    profilepicture: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/intenprofile/${userid}`);
        setProfile(response.data);
        setFormData({
          fullname: response.data.fullname,
          bio: response.data.bio,
          profilepicture: response.data.profilepicture,
        });
      } catch (err) {
        setError("Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userid]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/api/intenprofile/${userid}`, formData);
      setProfile(response.data);
      setEditMode(false);
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>{profile.fullname}</h2>
      <img 
        src={profile.profilepicture || "https://via.placeholder.com/150"} 
        alt="Profile" 
        width="150"
      />
      {editMode ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Full Name:</label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label>Bio:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label>Profile Picture URL:</label>
            <input
              type="text"
              name="profilepicture"
              value={formData.profilepicture}
              onChange={handleInputChange}
            />
          </div>
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditMode(false)}>Cancel</button>
        </form>
      ) : (
        <>
          <p><strong>Bio:</strong> {profile.bio}</p>
          <p><strong>User ID:</strong> {profile.userid}</p>
          <p><strong>Joined:</strong> {new Date(profile.createdat).toLocaleDateString()}</p>
          <button onClick={() => setEditMode(true)}>Edit Profile</button>
        </>
      )}
    </div>
  );
};

export default Profile;