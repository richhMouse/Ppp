import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { GraduationCap, LayoutDashboard, BookOpen, BrainCircuit, BarChart3, LogOut, Trophy, User, Code, Briefcase, Sun, Moon, Shield, FileText } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/roadmaps', label: 'Roadmaps', icon: BookOpen },
    { path: '/quizzes', label: 'Quizzes', icon: BrainCircuit },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/resume-analyzer', label: 'Resume', icon: FileText },
    { path: '/practice', label: 'Practice', icon: Code },
    { path: '/jobs', label: 'Jobs', icon: Briefcase },
    ...(user?.role === 'admin' ? [{ path: '/admin', label: 'Admin', icon: Shield }] : []),
  ];

  if (!user && (location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/')) {
    return null;
  }

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* Top row: Brand + User controls */}
        <div className="flex justify-between items-center h-14 lg:h-16">
          <Link to="/" className="flex items-center space-x-2 min-w-0 shrink-0">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 lg:p-2 rounded-lg">
              <GraduationCap className="h-5 w-5 lg:h-6 lg:w-6 text-white" />
            </div>
            <span className="font-bold text-base lg:text-xl gradient-text hidden md:inline truncate">
              Placement Preparation Platform
            </span>
            <span className="font-bold text-base gradient-text md:hidden">
              PPP
            </span>
          </Link>

          {user && (
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 group"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500 group-hover:rotate-180 transition-transform duration-500" />
                ) : (
                  <Moon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 group-hover:-rotate-180 transition-transform duration-500" />
                )}
              </button>

              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center ring-2 ring-offset-2 ring-blue-500/20">
                  <span className="text-white font-semibold text-sm">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="font-medium dark:text-gray-200 hidden lg:inline text-sm">{user.name}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-2.5 py-2 dark:text-gray-300 dark:hover:text-red-400 text-gray-600 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="hidden sm:inline text-sm font-medium">Logout</span>
              </button>
            </div>
          )}

          {!user && location.pathname !== '/' && (
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">
                Login
              </Link>
              <Link
                to="/signup"
                className="btn-primary px-4 py-2 rounded-lg text-white font-medium"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Nav Links Row - always visible, wraps on small screens */}
        {user && (
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 sm:gap-1.5 pb-2 sm:pb-3">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`nav-link flex items-center space-x-1.5 px-2 sm:px-3 py-1.5 rounded-lg transition-all text-sm ${
                  isActive(path)
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 font-semibold'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-gray-800'
                }`}
                title={label}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline font-medium">{label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
