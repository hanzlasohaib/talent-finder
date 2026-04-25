import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';
import Sidebar from '../components/Sidebar';

/**
 * Dashboard for Talent Seekers (Students/Job Seekers)
 * Modern sidebar + main content layout with statistics cards
 */
const DashboardSeeker = () => {
  const [user, setUser] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('applications'); // applications, bookmarks, recommended
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      const activeRole = localStorage.getItem('activeRole') || parsedUser.activeRole || parsedUser.role || 'seeker';
      
      // If active role is not seeker, redirect to finder dashboard
      if (activeRole !== 'seeker') {
        navigate('/dashboard/finder');
        return;
      }
      setUser({ ...parsedUser, activeRole });
    } catch (error) {
      navigate('/login');
      return;
    }

    // Fetch user data
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API endpoints when backend is ready
      // For now, use mock data
      const [appliedResponse, recommendedResponse] = await Promise.allSettled([
        api.get('/jobs/applied'),
        api.get('/jobs/recommended'),
      ]);

      if (appliedResponse.status === 'fulfilled') {
        setAppliedJobs(appliedResponse.value.data || []);
      } else {
        // Get applied jobs from localStorage
        const savedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
        const currentUserData = localStorage.getItem('user');
        const currentUser = currentUserData ? JSON.parse(currentUserData) : user;
        const jobIds = savedApplications
          .filter(app => app.userId === currentUser?.id || app.userId === user?.id)
          .map(app => app.jobId?.toString());
        
        // Get job details (in real app, fetch from API)
        const allJobs = getMockRecommendedJobs(); // This would be from API
        setAppliedJobs(allJobs.filter(job => jobIds.includes((job.id || job._id)?.toString())));
      }

      if (recommendedResponse.status === 'fulfilled') {
        setRecommendedJobs(recommendedResponse.value.data || []);
      } else {
        // Mock recommended jobs
        setRecommendedJobs(getMockRecommendedJobs());
      }

      // Fetch bookmarked jobs
      fetchBookmarkedJobs();
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use mock data as fallback
      setAppliedJobs([]);
      setRecommendedJobs(getMockRecommendedJobs());
      fetchBookmarkedJobs();
    } finally {
      setLoading(false);
    }
  };

  const fetchBookmarkedJobs = () => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    // In real app, fetch job details from API
    const allJobs = getMockRecommendedJobs();
    setBookmarkedJobs(allJobs.filter(job => bookmarks.includes(job.id?.toString())));
  };

  // Mock data function (remove when backend is ready)
  const getMockRecommendedJobs = () => {
    return [
      {
        id: 1,
        title: 'Frontend Developer',
        company: 'Tech Corp',
        location: 'Remote',
        salary: 70000,
        type: 'part-time',
        description: 'Join our team as a frontend developer...',
        skills: ['React', 'JavaScript', 'CSS'],
        postedDate: new Date().toISOString(),
      },
      {
        id: 2,
        title: 'Full Stack Engineer',
        company: 'StartupXYZ',
        location: 'San Francisco, CA',
        salary: 90000,
        type: 'startup',
        description: 'Looking for a full stack engineer...',
        skills: ['React', 'Node.js', 'MongoDB'],
        postedDate: new Date().toISOString(),
      },
      {
        id: 3,
        title: 'Hackathon Team Member',
        company: 'Tech Challenge',
        location: 'Remote',
        salary: 0,
        type: 'competition',
        description: 'Join our hackathon team for the upcoming competition...',
        skills: ['React', 'Node.js', 'Teamwork'],
        postedDate: new Date().toISOString(),
      },
    ];
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen relative">
      <div className="campus-dots"></div>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileMenuOpen(true)}
        className="lg:hidden fixed top-24 left-4 z-50 glow-button text-white p-3 rounded-xl shadow-lg hover:shadow-glow-lg transition-all"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <Sidebar user={user} currentPath={location.pathname} mobileOpen={mobileMenuOpen} setMobileOpen={setMobileMenuOpen} />
      
      {/* Main Content */}
      <div className="lg:ml-64 p-4 md:p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1.5">
              Welcome back, {user?.name || 'Seeker'}! 👋
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Manage your job applications and discover new opportunities.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
            <div className="glass-card p-4 md:p-5 hover:shadow-glass transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1.5">Applied Jobs</h3>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {appliedJobs.length}
              </p>
            </div>
            
            <div className="glass-card p-4 md:p-5 hover:shadow-glass transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1.5">Recommended</h3>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {recommendedJobs.length}
              </p>
            </div>
            
            <div className="glass-card p-4 md:p-5 hover:shadow-glass transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1.5">Saved Jobs</h3>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                {bookmarkedJobs.length}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="flex space-x-3 border-b border-gray-200 overflow-x-auto">
              <button
                onClick={() => setActiveTab('applications')}
                className={`px-4 py-2 font-semibold border-b-2 transition-colors text-sm whitespace-nowrap ${
                  activeTab === 'applications'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                My Applications ({appliedJobs.length})
              </button>
              <button
                onClick={() => setActiveTab('bookmarks')}
                className={`px-4 py-2 font-semibold border-b-2 transition-colors text-sm whitespace-nowrap ${
                  activeTab === 'bookmarks'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Saved Jobs ({bookmarkedJobs.length})
              </button>
              <button
                onClick={() => setActiveTab('recommended')}
                className={`px-4 py-2 font-semibold border-b-2 transition-colors text-sm whitespace-nowrap ${
                  activeTab === 'recommended'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Recommended ({recommendedJobs.length})
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'applications' && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">My Applications</h2>
                <button
                  onClick={() => navigate('/jobs')}
                  className="glow-button px-4 py-2 text-white rounded-lg transition-all duration-200 font-semibold text-sm"
                >
                  Browse More Jobs
                </button>
              </div>
              {appliedJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {appliedJobs.map((job) => {
                    // Get application status
                    const savedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
                    const currentUserData = localStorage.getItem('user');
                    const currentUser = currentUserData ? JSON.parse(currentUserData) : user;
                    const application = savedApplications.find(
                      app => app.jobId === (job.id || job._id)?.toString() && (app.userId === currentUser?.id || app.userId === user?.id)
                    );
                    const status = application?.status || 'pending';
                    
                    return (
                      <div key={job.id || job._id} className="relative">
                        <JobCard job={job} showBookmark={false} />
                        {status && (
                          <div className="absolute top-4 right-4 z-10">
                            <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                              status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              status === 'shortlisted' ? 'bg-blue-100 text-blue-700' :
                              status === 'rejected' ? 'bg-red-100 text-red-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="glass-card p-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 mb-4 text-lg">You haven't applied to any jobs yet.</p>
                  <button
                    onClick={() => navigate('/jobs')}
                    className="glow-button px-6 py-3 text-white rounded-lg transition-all duration-200 font-semibold"
                  >
                    Browse Jobs
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'bookmarks' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Jobs</h2>
              {bookmarkedJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bookmarkedJobs.map((job) => (
                    <JobCard key={job.id || job._id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="glass-card p-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 mb-4 text-lg">You haven't saved any jobs yet.</p>
                  <button
                    onClick={() => navigate('/jobs')}
                    className="glow-button px-6 py-3 text-white rounded-lg transition-all duration-200 font-semibold"
                  >
                    Browse Jobs
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'recommended' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h2>
              {recommendedJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendedJobs.map((job) => (
                    <JobCard key={job.id || job._id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="glass-card p-12 text-center">
                  <p className="text-gray-600">No recommendations available at the moment.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardSeeker;