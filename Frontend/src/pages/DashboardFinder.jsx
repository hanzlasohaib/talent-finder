import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import JobCardFinder from '../components/JobCardFinder';
import Loader from '../components/Loader';
import Sidebar from '../components/Sidebar';

/**
 * Dashboard for Talent Finders (Employers)
 * Modern sidebar + main content layout with job creation form and statistics
 */
const DashboardFinder = () => {
  const [user, setUser] = useState(null);
  const [myJobs, setMyJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    skills: '',
    requirements: '',
    type: 'part-time', // Job type: academic-project, startup, part-time, competition, team-search
    status: 'active', // active, draft, filled
  });
  const [creating, setCreating] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null); // Fixed: Moved before usage
  const [filterStatus, setFilterStatus] = useState('all'); // Fixed: Add filter state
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
      const activeRole = localStorage.getItem('activeRole') || parsedUser.activeRole || parsedUser.role || 'finder';
      
      // If active role is not finder, redirect to seeker dashboard
      if (activeRole !== 'finder') {
        navigate('/dashboard/seeker');
        return;
      }
      setUser({ ...parsedUser, activeRole });
    } catch (error) {
      navigate('/login');
      return;
    }

    // Fetch user's job posts
    fetchMyJobs();
  }, [navigate]);

  const fetchMyJobs = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API endpoint when backend is ready
      const response = await api.get('/jobs/my-jobs');
      setMyJobs(response.data || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      // Mock data for development
      setMyJobs(getMockJobs());
    } finally {
      setLoading(false);
    }
  };

  // Mock data function (remove when backend is ready)
  const getMockJobs = () => {
    return [
      {
        id: 1,
        title: 'Senior Software Engineer',
        company: user?.name || 'Your Company',
        location: 'Remote',
        salary: 120000,
        description: 'We are looking for an experienced software engineer...',
        skills: ['React', 'Node.js', 'TypeScript'],
        type: 'part-time',
        status: 'active',
        postedDate: new Date().toISOString(),
      },
    ];
  };

  const handleEditJob = (job) => {
    setEditingJobId(job.id || job._id);
    setNewJob({
      title: job.title || '',
      company: job.company || '',
      location: job.location || '',
      salary: job.salary?.toString() || '',
      description: job.description || '',
      skills: job.skills?.join(', ') || '',
      requirements: job.requirements?.join(', ') || '',
      type: job.type || 'part-time',
      status: job.status || 'active',
    });
    setShowCreateForm(true);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job posting?')) {
      return;
    }

    try {
      // TODO: Replace with actual API endpoint when backend is ready
      await api.delete(`/jobs/${jobId}`);
      setMyJobs(myJobs.filter(job => (job.id || job._id) !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
      // Mock deletion for development
      setMyJobs(myJobs.filter(job => (job.id || job._id) !== jobId));
    }
  };

  const handleMarkFilled = async (jobId) => {
    try {
      // TODO: Replace with actual API endpoint when backend is ready
      await api.patch(`/jobs/${jobId}`, { status: 'filled' });
      setMyJobs(myJobs.map(job => 
        (job.id || job._id) === jobId ? { ...job, status: 'filled' } : job
      ));
    } catch (error) {
      console.error('Error marking job as filled:', error);
      // Mock update for development
      setMyJobs(myJobs.map(job => 
        (job.id || job._id) === jobId ? { ...job, status: 'filled' } : job
      ));
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setCreating(true);

    try {
      // TODO: Replace with actual API endpoint when backend is ready
      const jobData = {
        ...newJob,
        salary: parseFloat(newJob.salary),
        skills: newJob.skills.split(',').map(s => s.trim()).filter(s => s),
      };

      if (editingJobId) {
        // Update existing job
        const response = await api.put(`/jobs/${editingJobId}`, jobData);
        setMyJobs(myJobs.map(job => 
          (job.id || job._id) === editingJobId ? response.data : job
        ));
        setEditingJobId(null);
      } else {
        // Create new job
        const response = await api.post('/jobs', jobData);
        setMyJobs([response.data, ...myJobs]);
      }
      
      // Reset form
      setNewJob({
        title: '',
        company: '',
        location: '',
        salary: '',
        description: '',
        skills: '',
        requirements: '',
        type: 'part-time',
        status: 'active',
      });
      setShowCreateForm(false);
      setEditingJobId(null);
    } catch (error) {
      console.error('Error creating job:', error);
      // Mock creation for development
      if (editingJobId) {
        // Update existing job
        setMyJobs(myJobs.map(job => 
          (job.id || job._id) === editingJobId ? {
            ...job,
            ...newJob,
            salary: parseFloat(newJob.salary) || 0,
            skills: newJob.skills.split(',').map(s => s.trim()).filter(s => s),
          } : job
        ));
        setEditingJobId(null);
      } else {
        // Create new job
        const mockJob = {
          id: Date.now(),
          ...newJob,
          salary: parseFloat(newJob.salary) || 0,
          skills: newJob.skills.split(',').map(s => s.trim()).filter(s => s),
          postedDate: new Date().toISOString(),
          company: user?.name || 'Your Company',
        };
        setMyJobs([mockJob, ...myJobs]);
      }
      setNewJob({
        title: '',
        company: '',
        location: '',
        salary: '',
        description: '',
        skills: '',
        requirements: '',
        type: 'part-time',
        status: 'active',
      });
      setShowCreateForm(false);
      setEditingJobId(null);
    } finally {
      setCreating(false);
    }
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
          <div className="mb-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1.5">
                Welcome, {user?.name || 'Finder'}! 👋
              </h1>
              <p className="text-gray-600 text-sm md:text-base">
                Manage your job postings and find talented candidates.
              </p>
            </div>
            <button
              onClick={() => {
                setShowCreateForm(!showCreateForm);
                if (showCreateForm) {
                  setEditingJobId(null);
                  setNewJob({
                    title: '',
                    company: '',
                    location: '',
                    salary: '',
                    description: '',
                    skills: '',
                    requirements: '',
                    type: 'part-time',
                    status: 'active',
                  });
                }
              }}
              className="glow-button px-5 py-2.5 text-white rounded-lg transition-all duration-200 font-semibold text-sm transform hover:scale-105"
            >
              {showCreateForm ? 'Cancel' : '+ Create New Job'}
            </button>
          </div>

          {/* Create Job Form */}
          {showCreateForm && (
            <div className="glass-card p-6 md:p-8 mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">
                {editingJobId ? 'Edit Job Posting' : 'Create New Job Posting'}
              </h2>
              <form onSubmit={handleCreateJob} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJob.title}
                      onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                      className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                      placeholder="e.g., Frontend Developer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJob.company}
                      onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                      className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={newJob.location}
                      onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                      placeholder="e.g., Remote, San Francisco, CA"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Salary (USD) *
                    </label>
                    <input
                      type="number"
                      required
                      value={newJob.salary}
                      onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                      className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                      placeholder="70000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Job Type *
                    </label>
                    <select
                      required
                      value={newJob.type}
                      onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                      className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                    >
                      <option value="academic-project">Academic Project</option>
                      <option value="startup">Startup/Collaboration</option>
                      <option value="part-time">Part-time Job</option>
                      <option value="competition">Competition/Hackathon</option>
                      <option value="team-search">Team Search</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Status *
                    </label>
                    <select
                      required
                      value={newJob.status}
                      onChange={(e) => setNewJob({ ...newJob, status: e.target.value })}
                      className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                    >
                      <option value="active">Active (Publish Now)</option>
                      <option value="draft">Save as Draft</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Description *
                  </label>
                  <textarea
                    required
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    rows={4}
                    className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                    placeholder="Describe the job role and responsibilities..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Required Skills (comma-separated) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.skills}
                    onChange={(e) => setNewJob({ ...newJob, skills: e.target.value })}
                    className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                    placeholder="React, JavaScript, Node.js"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={creating}
                    className="glow-button px-6 py-2.5 text-white rounded-lg transition-all duration-200 font-semibold text-sm transform hover:scale-105 disabled:opacity-50"
                  >
                    {creating 
                      ? (editingJobId ? 'Updating...' : 'Creating...') 
                      : (editingJobId ? 'Update Job Post' : 'Create Job Post')}
                  </button>
                </div>
              </form>
            </div>
          )}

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
              <h3 className="text-gray-600 text-xs font-medium mb-1.5">Active Jobs</h3>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {myJobs.length}
              </p>
            </div>
            
            <div className="glass-card p-4 md:p-5 hover:shadow-glass transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1.5">Total Applications</h3>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                -
              </p>
            </div>
            
            <div className="glass-card p-4 md:p-5 hover:shadow-glass transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1.5">Profile Views</h3>
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                -
              </p>
            </div>
          </div>

          {/* My Job Posts */}
          <div>
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-5">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">My Job Postings</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('active')}
                  className={`px-3 py-1.5 rounded-lg transition-colors text-xs font-medium ${
                    filterStatus === 'active' 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setFilterStatus('draft')}
                  className={`px-3 py-1.5 rounded-lg transition-colors text-xs font-medium ${
                    filterStatus === 'draft' 
                      ? 'bg-gray-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Drafts
                </button>
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-3 py-1.5 rounded-lg transition-colors text-xs font-medium ${
                    filterStatus === 'all' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                  }`}
                >
                  All
                </button>
              </div>
            </div>
            {(() => {
              // Filter jobs based on filterStatus without mutating original array
              const filteredJobs = filterStatus === 'all' 
                ? myJobs 
                : myJobs.filter(job => job.status === filterStatus);
              
              return filteredJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredJobs.map((job) => (
                    <JobCardFinder 
                      key={job.id || job._id} 
                      job={job}
                      onEdit={handleEditJob}
                      onDelete={handleDeleteJob}
                      onMarkFilled={handleMarkFilled}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass-card p-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <p className="text-gray-600 mb-4 text-lg">
                    {filterStatus === 'all' 
                      ? "You haven't posted any jobs yet." 
                      : `No ${filterStatus} jobs found.`}
                  </p>
                  {filterStatus === 'all' && (
                    <button
                      onClick={() => setShowCreateForm(true)}
                      className="glow-button px-6 py-3 text-white rounded-lg transition-all duration-200 font-semibold"
                    >
                      Create Your First Job
                    </button>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardFinder;