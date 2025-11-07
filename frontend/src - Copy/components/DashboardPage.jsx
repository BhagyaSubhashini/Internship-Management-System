import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DashboardPage = () => {
  const [internCount, setInternCount] = useState(0);
  const [nonInternCount, setNonInternCount] = useState(0);

  // Fetch counts from the backend
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await fetch('http://localhost:5000/counts');
        const data = await response.json();

        if (data.success) {
          setInternCount(data.internCount);
          setNonInternCount(data.nonInternCount);
        } else {
          console.error('Failed to fetch counts');
        }
      } catch (error) {
        console.error('Error fetching counts:', error);
      }
    };

    fetchCounts();
  }, []);

  // Data for the chart
  const chartData = [
    { name: 'Intern', count: internCount },
    { name: 'Non-Interns', count: nonInternCount },
  ];

  return (
    <div className="bg-slate-100 h-full p-4">
      <h1 className="text-xl font-bold">Dashboard</h1>

      <div className="mt-6">
        <h2 className="text-lg font-semibold">Employee Counts</h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-medium">Interns</h3>
            <p className="text-2xl font-bold">{internCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-medium">Non-Interns</h3>
            <p className="text-2xl font-bold">{nonInternCount}</p>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">Students Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardPage;
