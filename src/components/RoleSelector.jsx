import React from 'react';
import { useAuthStore } from '../../stores/authStore';
import { ROLE_CONFIGS } from '../../utils/constants';

export const RoleSelector = ({ onSelect }) => {
  const roles = Object.entries(ROLE_CONFIGS).map(([id, config]) => ({
    id,
    ...config,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">NEXUS</h1>
          <p className="text-xl text-slate-300">
            India's Operating System for Social Impact
          </p>
          <p className="text-slate-400 mt-2">
            Choose your role to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => onSelect(role.id)}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 text-left"
            >
              <div className="text-4xl mb-4">{role.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{role.label}</h3>
              <p className="text-gray-600 text-sm mb-4">
                {role.id === 'volunteer' && 'Contribute time & skills to make a difference'}
                {role.id === 'ngo' && 'Manage operations & coordinate volunteers'}
                {role.id === 'citizen' && 'Report issues & request community help'}
                {role.id === 'government' && 'Command center for disaster management'}
                {role.id === 'donor' && 'Fund & track social impact'}
                {role.id === 'responder' && 'Rapid emergency response coordination'}
              </p>
              <div className="flex flex-wrap gap-2">
                {role.modules.slice(0, 3).map((mod) => (
                  <span key={mod.id} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                    {mod.label}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center text-slate-400 text-sm">
          <p>Already have an account? Sign in to continue.</p>
        </div>
      </div>
    </div>
  );
};
