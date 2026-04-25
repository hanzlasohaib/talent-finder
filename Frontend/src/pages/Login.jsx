import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

/**
 * Login Page
 * Modern centered card layout with gradient buttons and smooth transitions
 * - Soft shadows and rounded corners
 * - Input fields with hover glow effect
 * - Gradient submit button
 */
const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // TODO: Replace with actual API endpoint when backend is ready
      // For now, use mock authentication
      const response = await api.post('/auth/login', formData);
      
      // Store token and user data
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Dispatch event to update navbar
      window.dispatchEvent(new Event('auth-change'));

      // Redirect based on user role
      if (user.role === 'seeker') {
        navigate('/dashboard/seeker');
      } else if (user.role === 'finder') {
        navigate('/dashboard/finder');
      } else {
        navigate('/');
      }
    } catch (err) {
      // Handle error - use mock for now if API is not ready
      if (err.response) {
        setError(err.response.data.message || 'Login failed. Please check your credentials.');
      } else {
        // Mock login for development (remove when backend is ready)
        console.warn('Backend not ready, using mock login');
        const role = formData.email.includes('finder') ? 'finder' : 'seeker';
        const mockUser = {
          id: 1,
          email: formData.email,
          name: 'Test User',
          role: role,
          activeRole: role, // Set active role
          canSwitch: true, // Users can switch roles
        };
        localStorage.setItem('token', 'mock-token-' + Date.now());
        localStorage.setItem('activeRole', role); // Store active role
        localStorage.setItem('user', JSON.stringify(mockUser));
        
        // Dispatch event to update navbar
        window.dispatchEvent(new Event('auth-change'));
        
        if (mockUser.role === 'seeker') {
          navigate('/dashboard/seeker');
        } else {
          navigate('/dashboard/finder');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="campus-dots"></div>
      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-glow">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 text-gradient">
            Welcome Back
          </h2>
          <p className="text-gray-600 text-base">
            Sign in to your account to continue
          </p>
        </div>
        
        <form className="glass-card p-8 md:p-10 space-y-6 shadow-glow animate-fade-in-up" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg">
              <p className="font-medium">{error}</p>
            </div>
          )}
          
          <div className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="glass-input w-full px-4 py-3 rounded-xl placeholder-gray-400 text-gray-900"
                placeholder="you@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="glass-input w-full px-4 py-3 rounded-xl placeholder-gray-400 text-gray-900"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200">
                Forgot password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glow-button w-full py-2.5 px-4 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-base transform hover:scale-[1.02]"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors duration-200">
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;