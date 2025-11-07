import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const InternsPage = () => {
  // State variables
  const [interns, setInterns] = useState([]);
  const [filteredInterns, setFilteredInterns] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newIntern, setNewIntern] = useState({
    name: '',
    email: '',
    skill: '',
    degree: '',
    university: ''
  });

  // Fetch interns from the backend when the component mounts
  useEffect(() => {
    const fetchInterns = async () => {
      try {
        const response = await fetch('http://localhost:5000/non-interns');
        const data = await response.json();

        if (data.success) {
          setInterns(data.interns);
          setFilteredInterns(data.interns);
        } else {
          toast.error('Failed to fetch interns');
        }
      } catch (error) {
        toast.error('Error fetching interns');
      }
    };

    fetchInterns();
  }, []);

  // Filter interns based on search term
  useEffect(() => {
    const results = interns.filter(intern => 
      intern.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      intern.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInterns(results);
  }, [searchTerm, interns]);

  // Handle search input change
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle viewing intern details
  const handleViewDetails = (intern) => {
    setSelectedIntern(intern);
  };

  // Handle opening the add intern modal
  const handleAddIntern = () => {
    setIsAddModalOpen(true);
  };

  // Handle adding a new intern
  const handleAddInternConfirm = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/interns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newIntern),
      });

      const data = await response.json();

      if (data.success) {
        setInterns([...interns, data.intern]);
        setIsAddModalOpen(false);
        setNewIntern({ name: '', email: '', skill: '', degree: '', university: '' });
        toast.success('Intern added successfully');
      } else {
        toast.error('Failed to add intern');
      }
    } catch (error) {
      toast.error('Error adding intern');
    }
  };

  // Handle opening the edit modal
  const handleEdit = (intern) => {
    setSelectedIntern(intern);
    setIsEditModalOpen(true);
    setIsDeleteModalOpen(false);
  };

  // Handle updating an intern
  const handleUpdate = async (updatedIntern) => {
    try {
      const response = await fetch(`http://localhost:5000/interns/${updatedIntern.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedIntern),
      });

      const data = await response.json();

      if (data.success) {
        setInterns((prevInterns) =>
          prevInterns.map((intern) =>
            intern.id === updatedIntern.id ? updatedIntern : intern
          )
        );
        setIsEditModalOpen(false);
        setSelectedIntern(null);
        toast.success('Intern updated successfully');
      } else {
        toast.error('Failed to update intern');
      }
    } catch (error) {
      toast.error('Error updating intern');
    }
  };

  // Handle opening the delete modal
  const handleDelete = (intern) => {
    setSelectedIntern(intern);
    setIsDeleteModalOpen(true);
    setIsEditModalOpen(false);
  };

  // Handle deleting an intern
  const handleDeleteConfirm = async () => {
    try {
      const response = await fetch(`http://localhost:5000/interns/${selectedIntern.id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        setInterns((prevInterns) =>
          prevInterns.filter((intern) => intern.id !== selectedIntern.id)
        );
        setIsDeleteModalOpen(false);
        setSelectedIntern(null);
        toast.success('Intern deleted successfully');
      } else {
        toast.error('Failed to delete intern');
      }
    } catch (error) {
      toast.error('Error deleting intern');
    }
  };

  return (
    <div className="bg-slate-100 h-full p-4">
      {/* Search Bar */}
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Non-Intern Page</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={handleSearch}
          className="w-64 p-1 border border-gray-300 rounded"
        />
      </div>

      {/* Interns Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInterns.map((intern) => (
              <tr key={intern.id} className="border-b">
                <td className="p-3">{intern.name}</td>
                <td className="p-3">{intern.email}</td>
                <td className="p-3">
                 
                  
                  <button
                    onClick={() => handleDelete(intern)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Details Modal */}
      {selectedIntern && !isEditModalOpen && !isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Intern Details</h2>
            <p><strong>Name:</strong> {selectedIntern.name}</p>
            <p><strong>Email:</strong> {selectedIntern.email}</p>
           
            <button
              onClick={() => setSelectedIntern(null)}
              className="mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && selectedIntern && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Edit Intern</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUpdate(selectedIntern);
              }}
            >
              <div className="mb-4">
                <label className="block text-sm font-medium">Name</label>
                <input
                  type="text"
                  value={selectedIntern.name}
                  onChange={(e) =>
                    setSelectedIntern({ ...selectedIntern, name: e.target.value })
                  }
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={selectedIntern.email}
                  onChange={(e) =>
                    setSelectedIntern({ ...selectedIntern, email: e.target.value })
                  }
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setSelectedIntern(null);
                  }}
                  className="bg-gray-500 text-white py-2 px-4 rounded mr-2 hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && selectedIntern && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Delete Intern</h2>
            <p>Are you sure you want to delete <strong>{selectedIntern.name}</strong>?</p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setSelectedIntern(null);
                }}
                className="bg-gray-500 text-white py-2 px-4 rounded mr-2 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
};

export default InternsPage;