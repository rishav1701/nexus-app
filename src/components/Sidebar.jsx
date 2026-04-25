import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { ROLE_CONFIGS } from '../../utils/constants';
import { X } from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { role } = useAuthStore();
  const roleConfig = ROLE_CONFIGS[role];
  const modules = roleConfig?.modules || [];

  const handleNavigate = (moduleId) => {
    navigate(`/${moduleId}`);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white p-6 transform transition-transform duration-300 z-50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">{roleConfig?.label}</h2>
          <button onClick={onClose} className="md:hidden">
            <X />
          </button>
        </div>

        <nav className="space-y-2">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => handleNavigate(module.id)}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors flex items-center gap-2"
            >
              <span className="text-xl">{module.icon}</span>
              <span>{module.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};
