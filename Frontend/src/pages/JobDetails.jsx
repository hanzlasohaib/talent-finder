import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import Loader from '../components/Loader';

/**
 * Job Details Page
 * Modern job detail layout with gradient buttons and clean design
 * - Gradient apply button
 * - Enhanced card layouts
 * - Better typography and spacing
 */
const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [user, setUser] = useState(null);
  const [applied, setApplied] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null); // pending, shortlisted, rejected, accepted
  const [proposal, setProposal] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }

    fetchJobDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchJobDetails = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API endpoint when backend is ready
      const response = await api.get(`/jobs/${id}`);
      setJob(response.data);
      
      // Check if user has already applied
      if (user && user.role === 'seeker') {
        checkApplicationStatus();
      }
    } catch (error) {
      console.error('Error fetching job details:', error);
      // Mock data for development
      setJob(getMockJob(id));
    } finally {
      setLoading(false);
      // Check application status after job is loaded
      if (user && (localStorage.getItem('activeRole') || user.activeRole || user.role) === 'seeker') {
        checkApplicationStatus();
      }
    }
  };

  const checkApplicationStatus = async () => {
    try {
      // TODO: Check application status when backend is ready
      // const response = await api.get(`/jobs/${id}/application-status`);
      // setApplied(response.data.applied);
      // setApplicationStatus(response.data.status); // pending, shortlisted, rejected, accepted
      
      // Mock: Check localStorage for application status
      const savedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
      const application = savedApplications.find(app => app.jobId === id);
      if (application) {
        setApplied(true);
        setApplicationStatus(application.status || 'pending');
      }
    } catch (error) {
      console.error('Error checking application status:', error);
    }
  };

  // Mock data function (remove when backend is ready)
  const getMockJob = (jobId) => {
    const mockJobs = {
      1: {
        id: 1,
        title: 'Frontend Developer',
        company: 'Tech Corp',
        location: 'Remote',
        salary: 70000,
        description: 'We are looking for an experienced frontend developer to join our team. You will work on building modern web applications using React and modern JavaScript frameworks.',
        fullDescription: `We are seeking a talented Frontend Developer to join our dynamic team. In this role, you will be responsible for:
        
- Developing responsive web applications using React and modern JavaScript
- Collaborating with designers and backend developers
- Writing clean, maintainable code following best practices
- Participating in code reviews and team meetings
- Optimizing applications for maximum speed and scalability

Requirements:
- 2+ years of experience with React
- Strong knowledge of JavaScript, HTML, and CSS
- Experience with state management libraries
- Good understanding of RESTful APIs
- Excellent problem-solving skills`,
        skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Redux'],
        requirements: [
          '2+ years of experience with React',
          'Strong knowledge of JavaScript, HTML, and CSS',
          'Experience with state management',
          'Good communication skills',
        ],
        postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        companyInfo: 'Tech Corp is a leading technology company focused on innovation and cutting-edge solutions.',
      },
    };
    return mockJobs[jobId] || mockJobs[1];
  };

  const handleApply = async (e) => {
    e?.preventDefault();
    if (!user) {
      navigate('/login', { state: { from: `/jobs/${id}` } });
      return;
    }

    const activeRole = localStorage.getItem('activeRole') || user.activeRole || user.role;
    if (activeRole !== 'seeker') {
      alert('Please switch to Seeker mode to apply for jobs.');
      return;
    }

    setApplying(true);
    try {
      // TODO: Replace with actual API endpoint when backend is ready
      const applicationData = {
        jobId: id,
        proposal: proposal,
        resume: resumeFile ? resumeFile.name : null,
        status: 'pending',
      };

      await api.post(`/jobs/${id}/apply`, applicationData);
      
      // Save to localStorage for mock
      const savedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
      savedApplications.push({
        ...applicationData,
        jobId: id,
        userId: user.id,
        appliedAt: new Date().toISOString(),
        status: 'pending',
      });
      localStorage.setItem('applications', JSON.stringify(savedApplications));
      
      setApplied(true);
      setApplicationStatus('pending');
      setProposal('');
      setResumeFile(null);
      setShowApplyModal(false);
      alert('Application submitted successfully!');
    } catch (error) {
      console.error('Error applying for job:', error);
      // Mock application for development
      const savedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
      savedApplications.push({
        jobId: id,
        userId: user.id,
        appliedAt: new Date().toISOString(),
        status: 'pending',
        proposal: proposal,
      });
      localStorage.setItem('applications', JSON.stringify(savedApplications));
      setApplied(true);
      setApplicationStatus('pending');
      setProposal('');
      setShowApplyModal(false);
      alert('Application submitted successfully! (Mock)');
    } finally {
      setApplying(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { color: 'bg-yellow-100 text-yellow-700 border-yellow-300', label: 'Pending' },
      shortlisted: { color: 'bg-blue-100 text-blue-700 border-blue-300', label: 'Shortlisted' },
      rejected: { color: 'bg-red-100 text-red-700 border-red-300', label: 'Rejected' },
      accepted: { color: 'bg-green-100 text-green-700 border-green-300', label: 'Accepted' },
    };
    const badge = badges[status] || badges.pending;
    return (
      <span className={`px-4 py-2 rounded-lg font-semibold text-sm border-2 ${badge.color}`}>
        {badge.label}
      </span>
    );
  };

  if (loading) {
    return <Loader />;
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center relative">
        <div className="campus-dots"></div>
        <div className="text-center relative z-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Not Found</h2>
          <Link to="/jobs" className="text-indigo-600 hover:text-indigo-700 font-semibold">
            Back to Job List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div className="campus-dots"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative z-10">
        {/* Back Button */}
        <Link
          to="/jobs"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-6 font-semibold transition-colors duration-200"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Jobs
        </Link>

        {/* Job Header Card */}
        <div className="glass-card p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-5 gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">{job.title}</h1>
              <p className="text-base md:text-lg text-gray-600 mb-3 flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-900">{job.company}</span>
                <span className="text-gray-400 hidden sm:inline text-sm">•</span>
                <span>{job.location}</span>
              </p>
              {job.salary && (
                <p className="text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ${job.salary.toLocaleString()} / year
                </p>
              )}
            </div>
            {user && (localStorage.getItem('activeRole') || user.activeRole || user.role) === 'seeker' && (
              <div className="flex flex-col items-stretch md:items-end gap-2.5 md:min-w-[160px]">
                {applied && applicationStatus && (
                  <div className="flex justify-center md:justify-end">
                    {getStatusBadge(applicationStatus)}
                  </div>
                )}
                {!applied ? (
                  <button
                    onClick={() => setShowApplyModal(true)}
                    disabled={applying}
                    className="glow-button px-6 py-3 text-white rounded-lg transition-all duration-200 font-semibold text-sm md:text-base transform hover:scale-105 disabled:opacity-50 text-center w-full md:w-auto"
                  >
                    {applying ? 'Applying...' : 'Apply Now'}
                  </button>
                ) : (
                  <button
                    disabled
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg cursor-not-allowed font-semibold text-sm md:text-base shadow-lg text-center w-full md:w-auto"
                  >
                    ✓ Applied
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 pt-3">
            <p className="text-xs text-gray-500 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Posted {new Date(job.postedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Job Details */}
        <div className="glass-card p-6 md:p-8 mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-line leading-relaxed text-sm md:text-base">
              {job.fullDescription || job.description}
            </p>
          </div>
        </div>

        {/* Skills & Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
          <div className="glass-card p-5 md:p-6">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              Required Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card p-5 md:p-6">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              Requirements
            </h3>
            <ul className="list-none space-y-2">
              {job.requirements?.map((req, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                  <span className="text-indigo-600 mt-0.5 text-base">✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Company Info */}
        {job.companyInfo && (
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">About {job.company}</h3>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base">{job.companyInfo}</p>
          </div>
        )}

        {/* Apply Modal */}
        {showApplyModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-card max-w-2xl w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto relative z-10">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Apply for {job.title}</h2>
                <button
                  onClick={() => {
                    setShowApplyModal(false);
                    setProposal('');
                    setResumeFile(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleApply} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Proposal Message *
                  </label>
                  <textarea
                    required
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    rows={5}
                    className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                    placeholder="Tell us why you're a great fit for this position..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Upload Resume (Optional)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResumeFile(e.target.files[0])}
                    className="glass-input w-full px-3 py-2 rounded-lg text-sm"
                  />
                  {resumeFile && (
                    <p className="mt-1.5 text-xs text-gray-600">Selected: {resumeFile.name}</p>
                  )}
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowApplyModal(false);
                      setProposal('');
                      setResumeFile(null);
                    }}
                    className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applying}
                    className="glow-button px-5 py-2 text-white rounded-lg transition-all duration-200 font-semibold text-sm disabled:opacity-50"
                  >
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Call to Action */}
        {!user && (
          <div className="glass-card p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Interested in this position?</h3>
            <p className="text-gray-700 mb-6">
              Sign in or create an account to apply.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/login"
                className="glow-button px-6 py-3 text-white rounded-xl transition-all duration-200 font-semibold"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="glass-card px-6 py-3 bg-white/70 text-indigo-600 font-semibold rounded-xl hover:shadow-glass transition-all duration-200"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;