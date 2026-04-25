import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * Navbar Component
 * Responsive, dynamic, and role-based navigation bar for CampusConnect
 * - Fixed at top with glassmorphism background
 * - Logo on left, navigation links in center, user actions on right
 * - Mobile hamburger menu with smooth animations
 * - Role switching functionality with localStorage persistence
 */
const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [role, setRole] = useState('seeker'); // Default role
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check authentication status and load role from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    const savedRole = localStorage.getItem('role');

    if (token && userData) {
      setIsLoggedIn(true);
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        // Use saved role or user's role or default to 'seeker'
        setRole(savedRole || parsedUser.activeRole || parsedUser.role || 'seeker');
      } catch (error) {
        console.error('Error parsing user data:', error);
        setIsLoggedIn(false);
      }
    } else {
      setIsLoggedIn(false);
    }

    // Listen for auth changes (login/logout in other tabs or components)
    const handleAuthChange = () => {
      const newToken = localStorage.getItem('token');
      const newUserData = localStorage.getItem('user');
      if (newToken && newUserData) {
        setIsLoggedIn(true);
        try {
          const parsedUser = JSON.parse(newUserData);
          setUser(parsedUser);
          setRole(localStorage.getItem('role') || parsedUser.activeRole || parsedUser.role || 'seeker');
        } catch (error) {
          setIsLoggedIn(false);
        }
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    };

    window.addEventListener('auth-change', handleAuthChange);
    window.addEventListener('storage', handleAuthChange);

    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  /**
   * Switch Role Function
   * Updates role state and saves to localStorage
   */
  const switchRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('role', newRole);
    
    // Update user object if exists
    if (user) {
      const updatedUser = {
        ...user,
        activeRole: newRole,
        role: newRole,
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
    
    // Dispatch event to update other components
    window.dispatchEvent(new Event('auth-change'));
    
    // Navigate to appropriate dashboard
    if (newRole === 'seeker') {
      navigate('/dashboard/seeker');
    } else {
      navigate('/dashboard/finder');
    }
  };

  /**
   * Logout Function
   * Clears localStorage and redirects to login
   */
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('activeRole');
    localStorage.removeItem('applications');
    localStorage.removeItem('bookmarks');
    
    setIsLoggedIn(false);
    setUser(null);
    setRole('seeker');
    
    // Dispatch event to update navbar
    window.dispatchEvent(new Event('auth-change'));
    
    navigate('/login');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section (Left) */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center space-x-2 group"
          >
            <div className="w-9 h-9 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center transform transition-transform duration-200 group-hover:scale-110 shadow-md">
              <span className="text-base font-bold text-white">CC</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-indigo-500 via-violet-600 to-indigo-500 bg-clip-text text-transparent hidden sm:block">
              CampusConnect
            </span>
          </Link>

          {/* Navigation Links (Center) - Desktop Only */}
          <div className="hidden md:flex items-center space-x-6 flex-1 justify-center">
            <Link
              to="/"
              className="text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-3 py-2 rounded-lg hover:bg-indigo-50"
            >
              Home
            </Link>
            <Link
              to="/jobs"
              className="text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-3 py-2 rounded-lg hover:bg-indigo-50"
            >
              Jobs
            </Link>
            <Link
              to="/about"
              className="text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-3 py-2 rounded-lg hover:bg-indigo-50"
            >
              About
            </Link>
          </div>

          {/* User Actions (Right Side) - Desktop Only */}
          <div className="hidden md:flex items-center space-x-4">
            {!isLoggedIn ? (
              // Not Logged In: Show Login and Register buttons
              <>
                <Link
                  to="/login"
                  className="text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold px-6 py-2 rounded-lg hover:from-indigo-600 hover:to-violet-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  Register
                </Link>
              </>
            ) : (
              // Logged In: Show Role Dropdown, Dashboard, Messages, Logout
              <>
                {/* Role Dropdown */}
                <div className="relative">
                  <select
                    value={role}
                    onChange={(e) => switchRole(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-800 font-medium cursor-pointer hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="seeker">Seeker</option>
                    <option value="finder">Finder</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>

                {/* Dashboard Button */}
                <Link
                  to={role === 'seeker' ? '/dashboard/seeker' : '/dashboard/finder'}
                  className="text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
                >
                  Dashboard
                </Link>

                {/* Messages Icon */}
                <Link
                  to="/messages"
                  className="text-gray-800 hover:text-indigo-600 transition-all duration-200 p-2 rounded-lg hover:bg-indigo-50 relative"
                  title="Messages"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  {/* Notification Badge (optional - can be removed if not needed) */}
                  <span className="absolute top-1 right-1 block h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white"></span>
                </Link>

                {/* User Info */}
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-indigo-50">
                  <div className="w-7 h-7 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-xs">
                      {(user?.name || user?.email || 'U')[0].toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-gray-800 hidden lg:block">
                    {user?.name || 'User'}
                  </span>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="text-gray-800 hover:text-red-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-800 p-2 rounded-lg hover:bg-gray-100 transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu - Slide Down Animation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-3 border-t border-gray-200">
            {/* Mobile Navigation Links */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
            >
              Home
            </Link>
            <Link
              to="/jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
            >
              Jobs
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
            >
              About
            </Link>

            {/* Mobile User Actions */}
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold px-6 py-2 rounded-lg hover:from-indigo-600 hover:to-violet-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg text-center"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                {/* Mobile Role Dropdown */}
                <div className="px-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role:</label>
                  <select
                    value={role}
                    onChange={(e) => {
                      switchRole(e.target.value);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-800 font-medium cursor-pointer hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="seeker">Seeker</option>
                    <option value="finder">Finder</option>
                  </select>
                </div>

                {/* Mobile Dashboard Button */}
                <Link
                  to={role === 'seeker' ? '/dashboard/seeker' : '/dashboard/finder'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
                >
                  Dashboard
                </Link>

                {/* Mobile Messages Link */}
                <Link
                  to="/messages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-800 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-indigo-50"
                >
                  Messages
                </Link>

                {/* Mobile User Info */}
                <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-indigo-50">
                  <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {(user?.name || user?.email || 'U')[0].toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-800">
                    {user?.name || 'User'}
                  </span>
                </div>

                {/* Mobile Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-gray-800 hover:text-red-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
