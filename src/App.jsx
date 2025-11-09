import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Dummy donation data
const data = [
  { month: "Jan", amount: 4000 },
  { month: "Feb", amount: 3000 },
  { month: "Mar", amount: 2000 },
  { month: "Apr", amount: 2780 },
  { month: "May", amount: 1890 },
  { month: "Jun", amount: 2390 },
  { month: "Jul", amount: 3490 },
];

// Stats
const totalDonations = data.reduce((sum, d) => sum + d.amount, 0);
const donors = 45;

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Donation Tracking Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl mb-8">
        <div className="bg-white shadow-md rounded-2xl p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-600">Total Donations</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            ₹{totalDonations.toLocaleString()}
          </p>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-600">Total Donors</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">{donors}</p>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-3xl">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
          Monthly Donation Trend
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#8884d8"
              strokeWidth={2}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <footer className="mt-10 text-gray-500 text-sm">
        © 2025 Donation Dashboard | Made by Shubhaangi 💖
      </footer>
    </div>
  );
};

export default App;
