import { Link } from 'react-router-dom';

/**
 * Landing Page
 * Modern homepage with hero section, gradient background, and feature cards
 * - Hero section with gradient background and CTA buttons
 * - Section cards for "For Seekers" and "For Finders" (2-column on desktop, stacked on mobile)
 * - Modern, minimal design with smooth transitions
 */
const Landing = () => {
  return (
    <div className="min-h-screen relative">
      <div className="campus-dots"></div>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 leading-tight px-2 animate-fade-in-up">
              Connect Talent with
              <span className="block text-gradient mt-2">
                Opportunity
              </span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-700 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed px-4 font-medium animate-fade-in-up">
              CampusConnect bridges the gap between talented students and innovative employers.
              <span className="block mt-2 text-gray-600 font-normal text-sm md:text-base">Find your dream job or discover the next generation of talent.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
              <Link
                to="/register"
                className="glow-button px-6 py-3 text-white rounded-lg hover:shadow-glow-lg transition-all duration-200 font-semibold text-base transform hover:scale-105 w-full sm:w-auto min-w-[140px] text-center"
              >
                Get Started
              </Link>
              <Link
                to="/jobs"
                className="glass-card px-6 py-3 bg-white/70 text-indigo-600 font-semibold text-base shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 w-full sm:w-auto min-w-[140px] text-center"
              >
                Find Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* For Seekers & For Finders Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Path
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you're looking for talent or opportunities, we've got you covered.
          </p>
        </div>
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {/* For Seekers Card */}
          <div className="glass-card p-8 md:p-10 hover:shadow-glass hover:scale-[1.02] transition-all duration-300 flex flex-col h-full animate-fade-in-up">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 flex-shrink-0 shadow-glow">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">For Talent Seekers</h3>
            <p className="text-gray-600 mb-5 leading-relaxed text-sm md:text-base flex-grow">
              Students and job seekers can discover amazing opportunities, apply with ease, 
              and get matched with roles that fit your skills and aspirations.
            </p>
            <ul className="space-y-2 mb-6 text-gray-600 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold text-base flex-shrink-0 mt-0.5">✓</span>
                <span>Browse hundreds of job opportunities</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold text-base flex-shrink-0 mt-0.5">✓</span>
                <span>Get personalized job recommendations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold text-base flex-shrink-0 mt-0.5">✓</span>
                <span>Track your applications easily</span>
              </li>
            </ul>
            <Link
              to="/register"
              className="glow-button inline-block px-5 py-2 text-white rounded-lg hover:shadow-glow-lg transition-all duration-200 font-semibold text-sm text-center mt-auto"
            >
              Start Seeking →
            </Link>
          </div>

          {/* For Finders Card */}
          <div className="glass-card p-8 md:p-10 hover:shadow-glass hover:scale-[1.02] transition-all duration-300 flex flex-col h-full animate-fade-in-up">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4 flex-shrink-0 shadow-glow">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">For Talent Finders</h3>
            <p className="text-gray-600 mb-5 leading-relaxed text-sm md:text-base flex-grow">
              Employers can post job openings, reach talented candidates, and find the perfect 
              fit for your team from a pool of motivated students and professionals.
            </p>
            <ul className="space-y-2 mb-6 text-gray-600 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold text-base flex-shrink-0 mt-0.5">✓</span>
                <span>Post jobs and reach top talent</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold text-base flex-shrink-0 mt-0.5">✓</span>
                <span>Manage applications efficiently</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold text-base flex-shrink-0 mt-0.5">✓</span>
                <span>Connect directly with candidates</span>
              </li>
            </ul>
            <Link
              to="/register"
              className="glow-button inline-block px-5 py-2 text-white rounded-lg hover:shadow-glow-lg transition-all duration-200 font-semibold text-sm text-center mt-auto"
            >
              Start Finding →
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 mb-12 md:mb-16">
        <div className="glass-card p-8 md:p-12 relative">
          <div className="campus-dots"></div>
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose CampusConnect?
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the future of talent recruitment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative z-10">
            <div className="glass-card p-8 hover:shadow-glass transition-all duration-300 text-center hover:scale-105 flex flex-col">
              <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 flex-shrink-0">
                <span className="text-4xl">🎯</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Targeted Matching</h3>
              <p className="text-gray-600 leading-relaxed text-base flex-grow">
                Our smart matching algorithm connects you with opportunities that fit your skills and goals.
              </p>
            </div>
            <div className="glass-card p-8 hover:shadow-glass transition-all duration-300 text-center hover:scale-105 flex flex-col">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 flex-shrink-0">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Fast & Easy</h3>
              <p className="text-gray-600 leading-relaxed text-base flex-grow">
                Simple application process. Get started in minutes and find opportunities quickly.
              </p>
            </div>
            <div className="glass-card p-8 hover:shadow-glass transition-all duration-300 text-center hover:scale-105 flex flex-col">
              <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 flex-shrink-0">
                <span className="text-4xl">🤝</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Direct Connection</h3>
              <p className="text-gray-600 leading-relaxed text-base flex-grow">
                Connect directly with employers and candidates without middlemen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
        <div className="glass-card text-gray-900 py-12 md:py-16 lg:py-20 relative max-w-4xl mx-auto">
          <div className="campus-dots"></div>
          <div className="px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Ready to Get Started?
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-10 text-gray-700 max-w-2xl mx-auto">
              Join thousands of students and employers already using CampusConnect.
            </p>
            <Link
              to="/register"
              className="glow-button inline-block px-8 md:px-10 py-4 text-white rounded-xl hover:shadow-glow-lg transition-all duration-200 font-bold text-base md:text-lg transform hover:scale-105"
            >
              Create Your Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;