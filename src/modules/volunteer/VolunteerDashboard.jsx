import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Heart, Target, TrendingUp, Award } from 'lucide-react';

export const VolunteerDashboard = () => {
  const impactData = [
    { month: 'Jan', hours: 8, tasks: 2 },
    { month: 'Feb', hours: 12, tasks: 3 },
    { month: 'Mar', hours: 15, tasks: 4 },
    { month: 'Apr', hours: 18, tasks: 5 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Welcome, Volunteer!</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Impact Points</p>
                <p className="text-3xl font-bold text-slate-900">2,450</p>
              </div>
              <Award className="text-yellow-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Tasks Completed</p>
                <p className="text-3xl font-bold text-slate-900">14</p>
              </div>
              <Target className="text-green-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Hours Volunteered</p>
                <p className="text-3xl font-bold text-slate-900">53</p>
              </div>
              <Heart className="text-red-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Reliability Score</p>
                <p className="text-3xl font-bold text-slate-900">4.8/5</p>
              </div>
              <TrendingUp className="text-blue-500" size={40} />
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Your Impact Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={impactData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="hours" stroke="#14B8A6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Recent Task Assignments</h2>
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-slate-900">Medical Camp - District Hospital</h3>
                  <p className="text-slate-600 text-sm mt-1">Medical Assistance Needed</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Active</span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-slate-900">Food Distribution Drive</h3>
                  <p className="text-slate-600 text-sm mt-1">Community Service</p>
                </div>
                <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
