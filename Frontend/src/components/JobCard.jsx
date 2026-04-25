import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

/**
 * JobCard Component
 * Modern job card with hover animations and gradient accents
 * - Smooth scale-up and shadow increase on hover
 * - Gradient tags for skills
 * - Clean, modern styling
 * - Bookmark functionality for seekers
 */
const JobCard = ({ job, showBookmark = true }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [user, setUser] = useState(null);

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

    // Check if job is bookmarked
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    const jobId = job?.id || job?._id;
    if (jobId) {
      setIsBookmarked(bookmarks.includes(jobId) || bookmarks.includes(jobId.toString()));
    }
  }, [job]);

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      return;
    }

    const jobId = job?.id || job?._id;
    if (!jobId) return;
    
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    const jobIdStr = jobId.toString();
    
    if (isBookmarked) {
      // Remove bookmark
      const updatedBookmarks = bookmarks.filter(id => id?.toString() !== jobIdStr && id !== jobId);
      localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
      setIsBookmarked(false);
    } else {
      // Add bookmark
      if (!bookmarks.includes(jobId) && !bookmarks.includes(jobIdStr)) {
        bookmarks.push(jobIdStr);
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
        setIsBookmarked(true);
      }
    }
  };

  const getJobTypeLabel = (type) => {
    const types = {
      'academic-project': 'Academic',
      'startup': 'Startup',
      'part-time': 'Part-time',
      'competition': 'Competition',
      'team-search': 'Team',
    };
    return types[type] || '';
  };

  const getJobTypeColor = (type) => {
    const colors = {
      'academic-project': 'from-blue-500 to-blue-600',
      'startup': 'from-purple-500 to-purple-600',
      'part-time': 'from-green-500 to-green-600',
      'competition': 'from-orange-500 to-orange-600',
      'team-search': 'from-pink-500 to-pink-600',
    };
    return colors[type] || 'from-gray-500 to-gray-600';
  };
  return (
    <div className="glass-card p-6 hover:shadow-glass transition-all duration-300 hover:scale-[1.02] group relative animate-fade-in-up">
      {/* Bookmark Button */}
      {showBookmark && user && (localStorage.getItem('activeRole') || user.activeRole || user.role) === 'seeker' && (
        <button
          onClick={handleBookmark}
          className="absolute top-3 right-3 p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark this job'}
        >
          <svg
            className={`w-4 h-4 ${isBookmarked ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`}
            fill={isBookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      )}

      {/* Job Type Badge */}
      {job.type && (
        <span className={`absolute top-3 left-3 px-2 py-0.5 bg-gradient-to-r ${getJobTypeColor(job.type)} text-white rounded-md text-[10px] font-semibold shadow-md`}>
          {getJobTypeLabel(job.type)}
        </span>
      )}

      <div className="flex justify-between items-start mb-3 mt-7">
        <div className="flex-1 pr-2">
          <h3 className="text-lg font-bold text-gray-900 mb-1.5 group-hover:text-indigo-600 transition-colors duration-200">
            {job.title || 'Software Engineer'}
          </h3>
          <p className="text-gray-600 text-xs mb-2 flex items-center gap-1.5">
            <span className="font-medium">{job.company || 'Company Name'}</span>
            <span className="text-gray-400 text-xs">•</span>
            <span>{job.location || 'Remote'}</span>
          </p>
        </div>
        {job.salary && (
          <span className="px-3 py-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-lg font-semibold text-xs shadow-glow whitespace-nowrap">
            ${(job.salary / 1000).toFixed(0)}k
          </span>
        )}
      </div>
      
      <p className="text-gray-700 mb-3 line-clamp-2 text-xs leading-relaxed">
        {job.description || 'Job description goes here...'}
      </p>
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.skills?.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="px-2 py-0.5 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 rounded-full text-[10px] font-medium border border-indigo-100"
          >
            {skill}
          </span>
        ))}
        {job.skills?.length > 3 && (
          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-medium">
            +{job.skills.length - 3} more
          </span>
        )}
      </div>
      
      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="text-[10px] text-gray-500">
          {job.postedDate ? new Date(job.postedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Recently'}
        </span>
        <Link
          to={`/jobs/${job.id || job._id || 1}`}
          className="glow-button px-3 py-1.5 text-white rounded-lg transition-all duration-200 text-xs font-semibold transform hover:scale-105 shadow-glow"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default JobCard;