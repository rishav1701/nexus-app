import React from 'react';
import { AlertTriangle, MapPin, Users, Zap } from 'lucide-react';

export const GovernmentDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Disaster Command Center</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Active Incidents</p>
                <p className="text-3xl font-bold text-slate-900">12</p>
              </div>
              <AlertTriangle className="text-red-600" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Volunteers Deployed</p>
                <p className="text-3xl font-bold text-slate-900">523</p>
              </div>
              <Users className="text-yellow-600" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Response Time (Avg)</p>
                <p className="text-3xl font-bold text-slate-900">4m</p>
              </div>
              <Zap className="text-blue-600" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Regions Covered</p>
                <p className="text-3xl font-bold text-slate-900">8</p>
              </div>
              <MapPin className="text-green-600" size={40} />
            </div>
          </div>
        </div>

        {/* Active Incidents List */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Active Incidents</h2>
          <div className="space-y-4">
            {[
              { type: 'Flood', location: 'District A', severity: 'High', volunteers: 45 },
              { type: 'Fire', location: 'District B', severity: 'Medium', volunteers: 23 },
              { type: 'Landslide', location: 'District C', severity: 'High', volunteers: 67 },
            ].map((incident, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{incident.type}</h3>
                    <p className="text-slate-600 text-sm mt-1">📍 {incident.location}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      incident.severity === 'High'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {incident.severity}
                    </span>
                    <p className="text-slate-600 text-sm mt-2">👥 {incident.volunteers} volunteers</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
