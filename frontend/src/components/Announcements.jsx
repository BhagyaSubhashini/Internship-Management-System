import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AnnouncementCenter() {
  const [announcements, setAnnouncements] = useState([]);
  const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = () => {
    fetch("http://localhost:5005/api/announcements")
      .then((res) => res.json())
      .then((data) => {
        setAnnouncements(data);
        setFilteredAnnouncements(data);
      })
      .catch((err) => console.error(err));
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    filterAnnouncements(e.target.value, selectedMonth);
  };

  const handleMonthFilter = (e) => {
    setSelectedMonth(e.target.value);
    filterAnnouncements(searchTerm, e.target.value);
  };

  const filterAnnouncements = (searchTerm, selectedMonth) => {
    let filtered = announcements;

    if (searchTerm) {
      filtered = filtered.filter((announcement) =>
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedMonth) {
      filtered = filtered.filter((announcement) =>
        new Date(announcement.created_at).getMonth() + 1 === parseInt(selectedMonth)
      );
    }

    setFilteredAnnouncements(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-500 text-white fixed top-0 w-full z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Announcements Center</h1>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate("/announcements")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Announcement Center
              </button>
              <button
                onClick={() => navigate("/downloadableResources")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Downloadable Resources
              </button>
              <button
                onClick={() => navigate("/community-forum")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Community Forum
              </button>
              <button
                onClick={() => navigate("/intern-details")}
                className="hover:bg-blue-700 px-3 py-2 rounded transition duration-300"
              >
                Intern Details Wall
              </button>
              <button
                onClick={() => navigate("/login")}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300"

              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex pt-16">
        {/* Side Navbar */}
        <div className="w-64 bg-blue-600 text-white fixed h-full overflow-y-auto border-r-2 border-black">

          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Filters</h2>
            {/* Month Filter */}
            <div className="mb-4">
              <label className="block text-sm mb-2">Filter by Month</label>
              <select
                value={selectedMonth}
                onChange={handleMonthFilter}
                className="w-full p-2 bg-white text-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Months</option>
                <option value="1">January</option>
                <option value="2">February</option>
                <option value="3">March</option>
                <option value="4">April</option>
                <option value="5">May</option>
                <option value="6">June</option>
                <option value="7">July</option>
                <option value="8">August</option>
                <option value="9">September</option>
                <option value="10">October</option>
                <option value="11">November</option>
                <option value="12">December</option>
              </select>
            </div>

            {/* Search Bar */}
            <div>
              <label className="block text-sm mb-2">Search Announcements</label>
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search..."
                className="w-full p-2 bg-white text-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 ml-64 p-6">
          <div className="container mx-auto bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 p-6 border-b">Latest Announcements</h2>
            <div className="p-6">
              {filteredAnnouncements.length === 0 ? (
                <p className="text-gray-600">No announcements available.</p>
              ) : (
                <div className="space-y-4">
                  {filteredAnnouncements.map((announcement) => (
                    <div
                      key={announcement.id}
                      className="p-6 bg-gradient-to-r from-green-100 via-blue-100 to-indigo-100 rounded-lg shadow border border-gray-300 transition-shadow hover:shadow-lg"
                    >
                      <h3 className="text-lg font-semibold text-gray-800">{announcement.title}</h3>
                      <p className="text-gray-700 mt-2">{announcement.content}</p>
                      <p className="text-gray-700 mt-2">{announcement.attachment_url}</p>
                      <small className="text-gray-500 block mt-3">
                        Posted on: {new Date(announcement.created_at).toLocaleString()}
                      </small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnnouncementCenter;
