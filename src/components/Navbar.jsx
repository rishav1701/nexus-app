import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { ROLE_CONFIGS } from '../../utils/constants';
import { Menu, X, LogOut } from 'lucide-react';

export const Navbar = () => {
  const navigate = useNavigate();
  const { user, role, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const roleConfig = ROLE_CONFIGS[role];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <div className="text-2xl font-bold text-slate-900">NEXUS</div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{roleConfig?.icon}</span>
              <div>
                <p className="text-sm text-slate-600">Role</p>
                <p className="font-semibold text-slate-900">{roleConfig?.label}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-600 text-sm">Hi, {user.first_name || 'User'}</span>
              <button
                onClick={() => navigate('/profile')}
                className="w-8 h-8 bg-slate-200 rounded-full text-center line-height-8"
              >
                {user.first_name?.charAt(0) || 'U'}
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t">
            <div className="py-4 flex items-center gap-2 px-2">
              <span className="text-2xl">{roleConfig?.icon}</span>
              <div>
                <p className="text-sm text-slate-600">Role</p>
                <p className="font-semibold text-slate-900">{roleConfig?.label}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
