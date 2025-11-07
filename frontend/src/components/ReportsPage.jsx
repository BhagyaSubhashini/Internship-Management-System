import React, { useState, useEffect } from "react";

function App() {
  const [announcements, setAnnouncements] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author_id: "",
    start_date: "",
    end_date: "",
    category: "",
    attachment_url: "",
  });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = () => {
    fetch("http://localhost:5005/api/announcements")
      .then((res) => res.json())
      .then((data) => setAnnouncements(data))
      .catch((err) => console.error(err));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5005/api/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Announcement created!");
        setFormData({
          title: "",
          content: "",
          author_id: "",
          start_date: "",
          end_date: "",
          category: "",
          attachment_url: "",
        });
        fetchAnnouncements();
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      fetch(`http://localhost:5005/api/announcements/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => {
          alert("Announcement deleted!");
          fetchAnnouncements();
        })
        .catch((err) => console.error(err));
    }
  };

  return (
    <div className="min-h-screen p-4">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Create New Announcement</h2>
    
      <div className="container mx-auto mt-8 p-6 rounded-lg shadow-md border border-gray-300">
       
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4">
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={formData.title}
              onChange={handleInputChange}
              className="p-2 border rounded-lg"
              required
            />
            <input
              type="text"
              name="author_id"
              placeholder="Announced By"
              value={formData.author_id}
              onChange={handleInputChange}
              className="p-2 border rounded-lg"
              required
            />
            <textarea
              name="content"
              placeholder="Content"
              value={formData.content}
              onChange={handleInputChange}
              className="p-2 border rounded-lg"
              required
            />
            <input
              type="datetime-local"
              name="start_date"
              value={formData.start_date}
              onChange={handleInputChange}
              className="p-2 border rounded-lg"
              required
            />
            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleInputChange}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              name="attachment_url"
              placeholder="Attachment URL"
              value={formData.attachment_url}
              onChange={handleInputChange}
              className="p-2 border rounded-lg"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-800 transition duration-300"
            >
              Create Announcement
            </button>
          </div>
        </form>
      </div>

      <div className="container mx-auto mt-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Announcements</h2>
        {announcements.length === 0 ? (
          <p className="text-gray-600">No announcements available.</p>
        ) : (
          announcements.map((announcement) => (
            <div
              key={announcement.id}
              className="p-6 mb-4 rounded-lg shadow-md border border-gray-300"
            >
              <h3 className="text-lg font-semibold text-gray-700">{announcement.title}</h3>
              <p className="text-gray-700 mt-2">{announcement.content}</p>
              <small className="text-gray-500">
                Posted on: {new Date(announcement.created_at).toLocaleString()}
              </small>
              <div className="mt-3">
                <button
                  onClick={() => handleDelete(announcement.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition duration-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;