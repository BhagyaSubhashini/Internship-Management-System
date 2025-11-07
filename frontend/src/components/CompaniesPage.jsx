import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('addAdmin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [admins, setAdmins] = useState([]);
  const [confirmPassword, setConfirmPassword] = useState(''); // For password confirmation
  const [adminToDelete, setAdminToDelete] = useState(null); // Track admin to delete

  const fetchAdmins = async () => {
    try {
      const response = await fetch('http://localhost:5000/admins');
      const data = await response.json();
      if (data.success) {
        setAdmins(data.admins);
      }
    } catch (error) {
      toast.error('Failed to fetch admins');
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/add-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Admin added successfully!');
        setEmail('');
        setPassword('');
        fetchAdmins(); // Refresh the admin list
      } else {
        toast.error(data.message || 'Failed to add admin');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, oldPassword, newPassword }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Password updated!');
        setEmail('');
        setOldPassword('');
        setNewPassword('');
      } else {
        toast.error(data.message || 'Failed to update password');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleDeleteAdmin = async (adminId) => {
    try {
      const response = await fetch(`http://localhost:5000/remove-admin/${adminId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: confirmPassword }), // Send password for confirmation
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Admin deleted successfully');
        setConfirmPassword(''); // Clear the password field
        setAdminToDelete(null); // Close the confirmation modal
        fetchAdmins(); // Refresh the admin list
      } else {
        toast.error(data.message || 'Failed to delete admin');
      }
    } catch (error) {
      toast.error('Error deleting admin');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-xl font-bold mb-6">Admin Settings</h2>
        <nav className="space-y-4">
          {['addAdmin', 'changePassword', 'removeAdmin'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full py-3 px-4 text-left rounded-lg transition ${
                activeTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {tab === 'addAdmin' ? 'Add Admin' : tab === 'changePassword' ? 'Change Password' : 'Remove Admin'}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-10">
        {activeTab === 'addAdmin' && (
          <form onSubmit={handleAddAdmin} className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Add Admin</h3>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mb-4 p-2 border rounded" required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mb-4 p-2 border rounded" required />
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full mb-4 p-2 border rounded">
              <option value="admin">Admin</option>
              <option value="coordinator">Coordinator</option>
            </select>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add Admin</button>
          </form>
        )}

        {activeTab === 'changePassword' && (
          <form onSubmit={handleChangePassword} className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Change Password</h3>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mb-4 p-2 border rounded" required />
            <input type="password" placeholder="Old Password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="w-full mb-4 p-2 border rounded" required />
            <input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full mb-4 p-2 border rounded" required />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Change Password</button>
          </form>
        )}

        {activeTab === 'removeAdmin' && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Remove Admin</h3>
            {admins.map((admin) => (
              <div key={admin.id} className="flex justify-between p-4 border rounded mb-2">
                <div>
                  <p className="font-semibold">{admin.email}</p>
                  <p className="text-sm text-gray-500">{admin.role}</p>
                </div>
                <button
                  onClick={() => setAdminToDelete(admin.id)} // Open confirmation modal
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Confirmation Modal */}
      {adminToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Confirm Deletion</h3>
            <p className="mb-4">Are you sure you want to delete this admin? Please enter your password to confirm.</p>
            <input
              type="password"
              placeholder="Enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full mb-4 p-2 border rounded"
              required
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setAdminToDelete(null)} // Close modal
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteAdmin(adminToDelete)} // Confirm deletion
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default AdminSettings;