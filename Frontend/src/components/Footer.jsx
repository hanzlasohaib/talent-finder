import { Link } from 'react-router-dom';

/**
 * Footer Component
 * Modern footer with gradient background and clean layout
 */
const Footer = () => {
  return (
    <footer className="glass-footer mt-auto relative text-gray-900 backdrop-blur-xl">
      <div className="campus-dots"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8 md:mb-12">
          <div className="max-w-xs">
            <div className="flex items-center space-x-2 mb-3 md:mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-white">CC</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900">CampusConnect</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base">
              Connecting talent finders with talented students and job seekers. 
              Build your future career today.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-gray-900">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors duration-200 text-sm md:text-base inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-indigo-600 transition-colors duration-200 text-sm md:text-base inline-block">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-indigo-600 transition-colors duration-200 text-sm md:text-base inline-block">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-gray-900">Contact</h4>
            <div className="space-y-2 text-gray-600">
              <p className="text-sm md:text-base">
                Email: <a href="mailto:support@campusconnect.com" className="hover:text-indigo-600 transition-colors duration-200 font-medium">
                  support@campusconnect.com
                </a>
              </p>
              <p className="text-sm md:text-base">
                Connect with us on social media
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/30 pt-6 md:pt-8 text-center">
          <p className="text-gray-600 text-xs md:text-sm">
            &copy; {new Date().getFullYear()} CampusConnect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;