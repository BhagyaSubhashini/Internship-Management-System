import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DownloadableResources() {
  const [resources, setResources] = useState([]); // State to store downloadable resources
  const navigate = useNavigate();

  // Fetch resources from the backend
  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = () => {
    fetch("http://localhost:5075/api/resources")
      .then((res) => res.json())
      .then((data) => {
        setResources(data);
      })
      .catch((err) => console.error("Error fetching resources:", err));
  };

  // Handle download of a resource
  const handleDownload = (fileUrl, fileName) => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-500 text-white fixed top-0 w-full z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Downloadable Resources</h1>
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

            {/* Add filters here if needed */}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 ml-64 p-6">
          <div className="container mx-auto bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 p-6 border-b">
              Downloadable Resources
            </h2>
            <div className="p-6">
              {resources.length === 0 ? (
                <p className="text-gray-600">No resources available.</p>
              ) : (
                <div className="space-y-4">
                  {resources.map((resource) => (
                    <div
                      key={resource.id}
                      className="p-6 bg-gradient-to-r from-green-100 via-blue-100 to-indigo-100 rounded-lg shadow border border-gray-300 transition-shadow hover:shadow-lg"
                    >
                      <h3 className="text-lg font-semibold text-gray-800">
                        {resource.name}
                      </h3>
                      <p className="text-gray-700 mt-2">{resource.description}</p>
                      <button
                        onClick={() =>
                          handleDownload(resource.file_url, resource.name)
                        }
                        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300"
                      >
                        Download
                      </button>
                      <small className="text-gray-500 block mt-3">
                        Uploaded on: {new Date(resource.uploaded_at).toLocaleString()}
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

export default DownloadableResources;