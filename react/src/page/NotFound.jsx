import { Link } from "react-router-dom";
import { Home, ArrowLeft, Search, BookOpen } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center px-6 relative">
      
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      <div className="relative z-10 max-w-3xl w-full text-center">
        
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-[120px] md:text-[180px] font-black bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent leading-none">
            404
          </h1>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-3xl bg-white shadow-xl border border-slate-200 flex items-center justify-center">
            <Search size={42} className="text-indigo-600" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track and continue your learning journey.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-all duration-300">
            <BookOpen
              size={34}
              className="text-indigo-600 mx-auto mb-3"
            />
            <h3 className="font-bold text-slate-800">
              Browse Courses
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Explore hundreds of premium courses.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-all duration-300">
            <Home
              size={34}
              className="text-violet-600 mx-auto mb-3"
            />
            <h3 className="font-bold text-slate-800">
              Go Home
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Return to LMS homepage instantly.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-all duration-300">
            <Search
              size={34}
              className="text-cyan-600 mx-auto mb-3"
            />
            <h3 className="font-bold text-slate-800">
              Find Content
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Search courses, teachers and lessons.
            </p>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          
          <Link
            to="/"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-indigo-600
              via-violet-600
              to-cyan-500
              text-white
              font-semibold
              shadow-xl
              hover:scale-105
              transition-all
              duration-300
            "
          >
            <Home size={20} />
            Back To Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              px-8
              py-4
              rounded-2xl
              bg-white
              border
              border-slate-200
              text-slate-700
              font-semibold
              shadow-md
              hover:bg-slate-50
              hover:scale-105
              transition-all
              duration-300
            "
          >
            <ArrowLeft size={20} />
            Go Back
          </button>

        </div>

        {/* Bottom Text */}
        <p className="mt-12 text-sm text-slate-400">
          LMS Platform • Learn • Teach • Grow 🚀
        </p>
      </div>
    </div>
  );
};

export default NotFound;