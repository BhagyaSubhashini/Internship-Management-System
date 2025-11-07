import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfessionalDetails = () => {
  const [details, setDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [selectedDetail, setSelectedDetail] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5089/api/professional-details')
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setDetails(data.professionalDetails);
        } else {
          setError(data.message);
        }
        setLoading(false);
      })
      .catch((error) => {
        setError('Failed to fetch data');
        setLoading(false);
      });
  }, []);

  const filteredDetails = details.filter((detail) =>
    detail.companyName.toLowerCase().includes(search.toLowerCase()) &&
    (filter ? detail.internshipType === filter : true)
  );

  const handleViewDetails = (detail) => {
    setSelectedDetail(detail);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedDetail(null);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg">Loading...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-red-500">Error: {error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-500 text-white fixed top-0 w-full z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Intern Details</h1>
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
        {/* Sidebar */}
        <div className="w-64 bg-blue-600 text-white fixed h-full overflow-y-auto border-r-2 border-black">
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Filters</h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className=" text-black w-full p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Internship Types</option>
              <option value="Software Developer">Software Developer</option>
              <option value="Data Analyst">Data Analyst</option>
              <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
              <option value="Cloud Engineer">Cloud Engineer</option>
              <option value="Web Developer">Web Developer</option>
              <option value="IT Support Specialist">IT Support Specialist</option>
              <option value="AI/ML Engineer">AI/ML Engineer</option>
              <option value="Mobile App Developer">Mobile App Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="DevOps Engineer">DevOps Engineer</option>

            </select>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 ml-64 p-6">
          {selectedDetail ? (
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 mt-4">
              <h2 className="text-2xl font-bold text-blue-800 mb-4">{selectedDetail.companyName}</h2>
              <div className="space-y-2">
                <p><strong>Role:</strong> {selectedDetail.roleJobTitle}</p>
                <p><strong>Start Date:</strong> {new Date(selectedDetail.startDate).toLocaleDateString()}</p>
                <p><strong>End Date:</strong> {selectedDetail.endDate ? new Date(selectedDetail.endDate).toLocaleDateString() : 'Present'}</p>
                <p><strong>Internship Type:</strong> {selectedDetail.internshipType}</p>
                <p><strong>Location:</strong> {selectedDetail.workLocation}</p>
                <p><strong>Salary:</strong> {selectedDetail.currentSalary}</p>
                <p><strong>Experience:</strong> {selectedDetail.yearsOfExperience} years</p>
              </div>
              <button
                onClick={handleBack}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
              >
                Back to List
              </button>
            </div>
          ) : (
            <>
              {/* Search Bar */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Search by company name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full md:w-1/3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDetails.map((detail) => (
                  <div
                    key={detail.id}
                    className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
                  >
                    <h2 className="text-xl font-bold text-blue-800 mb-4">{detail.roleJobTitle}</h2>
                    <div className="space-y-2">
                      <p><strong>Company:</strong> {detail.companyName}</p>
                      <p><strong>Start Date:</strong> {new Date(detail.startDate).toLocaleDateString()}</p>
                      <p><strong>End Date:</strong> {detail.endDate ? new Date(detail.endDate).toLocaleDateString() : 'Present'}</p>
                      <p><strong>Internship Type:</strong> {detail.internshipType}</p>
                      <p><strong>Location:</strong> {detail.workLocation}</p>
                      <p><strong>Salary:</strong> {detail.currentSalary}</p>
                      <p><strong>Experience:</strong> {detail.yearsOfExperience}</p>
                    </div>
                    <button
                      onClick={() => handleViewDetails(detail)}
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDetails;
