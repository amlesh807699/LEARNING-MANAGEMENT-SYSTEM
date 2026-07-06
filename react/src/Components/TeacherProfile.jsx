import { memo } from "react";
import {
  FaGraduationCap,
  FaBriefcase,
  FaBook,
  FaUsers,
} from "react-icons/fa";

const TeacherProfile = memo(({ teacher }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Top Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 h-40"></div>

        <div className="px-8 pb-10">

          <div className="-mt-16 flex flex-col md:flex-row items-center gap-6">

            <img
              src={
                teacher?.profilepic ||
                "https://i.pravatar.cc/200"
              }
              alt="Teacher"
              className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
            />

            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-slate-800">
                {teacher?.name || "Teacher"}
              </h2>

              <p className="text-slate-500 mt-2">
                {teacher?.email}
              </p>
            </div>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

            <div className="bg-indigo-50 rounded-2xl p-6 text-center">
              <FaGraduationCap className="mx-auto text-3xl text-indigo-600 mb-3" />
              <p className="text-sm text-slate-500">
                Education
              </p>
              <h3 className="font-bold text-lg">
                {teacher?.education || "Not Added"}
              </h3>
            </div>

            <div className="bg-cyan-50 rounded-2xl p-6 text-center">
              <FaBriefcase className="mx-auto text-3xl text-cyan-600 mb-3" />
              <p className="text-sm text-slate-500">
                Experience
              </p>
              <h3 className="font-bold text-lg">
                {teacher?.experience || 0} Years
              </h3>
            </div>

            <div className="bg-violet-50 rounded-2xl p-6 text-center">
              <FaBook className="mx-auto text-3xl text-violet-600 mb-3" />
              <p className="text-sm text-slate-500">
                Total Courses
              </p>
              <h3 className="font-bold text-lg">
                {teacher?.totalCourses || 0}
              </h3>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-6 text-center">
              <FaUsers className="mx-auto text-3xl text-emerald-600 mb-3" />
              <p className="text-sm text-slate-500">
                Students
              </p>
              <h3 className="font-bold text-lg">
                {teacher?.completedstudent || 0}
              </h3>
            </div>

          </div>

          {/* About */}

          <div className="mt-10">
            <h3 className="text-2xl font-bold mb-4">
              About
            </h3>

            <p className="text-slate-600 leading-8">
              {teacher?.description ||
                "No description available."}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
});

TeacherProfile.displayName = "TeacherProfile";

export default TeacherProfile;