import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

/**
 * Register Page
 * Modern centered card layout with gradient buttons and role selection
 * - Soft shadows and rounded corners
 * - Input fields with hover glow effect
 * - Gradient submit button
 */
const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'seeker', // 'seeker' or 'finder'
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

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      // TODO: Replace with actual API endpoint when backend is ready
      const { confirmPassword, ...registerData } = formData;
      const response = await api.post('/auth/register', registerData);
      
      // Store token and user data
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Dispatch event to update navbar
      window.dispatchEvent(new Event('auth-change'));

      // Redirect based on user role
      if (user.role === 'seeker') {
        navigate('/dashboard/seeker');
      } else {
        navigate('/dashboard/finder');
      }
    } catch (err) {
      // Handle error - use mock for now if API is not ready
      if (err.response) {
        setError(err.response.data.message || 'Registration failed. Please try again.');
      } else {
        // Mock registration for development (remove when backend is ready)
        console.warn('Backend not ready, using mock registration');
        const mockUser = {
          id: Date.now(),
          email: formData.email,
          name: formData.name,
          role: formData.role,
          activeRole: formData.role, // Set initial active role
          canSwitch: true, // Users can switch roles
        };
        localStorage.setItem('token', 'mock-token-' + Date.now());
        localStorage.setItem('activeRole', formData.role); // Store active role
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 text-gradient">
            Create Your Account
          </h2>
          <p className="text-gray-600 text-base">
            Join CampusConnect and start your journey today
          </p>
        </div>
        
        <form className="glass-card p-8 md:p-10 space-y-5 shadow-glow animate-fade-in-up" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg">
              <p className="font-medium">{error}</p>
            </div>
          )}
          
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="glass-input w-full px-4 py-3 rounded-xl placeholder-gray-400 text-gray-900"
                placeholder="John Doe"
              />
            </div>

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
              <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-2">
                I am a...
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="glass-input w-full px-4 py-3 rounded-xl shadow-sm"
              >
                <option value="seeker">Talent Seeker (Student/Job Seeker)</option>
                <option value="finder">Talent Finder (Employer)</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="glass-input w-full px-4 py-3 rounded-xl placeholder-gray-400 text-gray-900"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="glass-input w-full px-4 py-3 rounded-xl placeholder-gray-400 text-gray-900"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="glow-button w-full py-2.5 px-4 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-base transform hover:scale-[1.02]"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors duration-200">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;