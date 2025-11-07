import React, { useState } from "react";
import axios from "axios";

const ResourceForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    file_url: "",
  });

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
      const response = await axios.post("http://localhost:5075/resources", formData);
      console.log("Data inserted successfully:", response.data);
      setFormData({ name: "", description: "", file_url: "" });
      alert("Resource added successfully!");
    } catch (error) {
      console.error("Error inserting data:", error);
      alert("Failed to add resource. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full px-8">
      <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-6xl">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Create New Downlordable File</h2>
    
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
          <div>
            <label htmlFor="file_url" className="block text-sm font-medium text-gray-700">File URL</label>
            <input
              type="text"
              id="file_url"
              name="file_url"
              value={formData.file_url}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-medium text-sm hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResourceForm;
