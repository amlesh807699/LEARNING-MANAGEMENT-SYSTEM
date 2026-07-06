import { memo } from "react";
import { FaBookOpen } from "react-icons/fa";

const CourseOverview = memo(({ total }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">

      <div className="bg-white rounded-3xl shadow-2xl p-8">

        <div className="flex items-center gap-5">

          <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 flex items-center justify-center text-white text-2xl">
            <FaBookOpen />
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              Course Library
            </h2>

            <p className="text-slate-500">
              View and manage courses
            </p>
          </div>

        </div>

        <div className="mt-8 bg-indigo-50 rounded-2xl p-6">

          <p>Total Courses</p>

          <h3 className="text-5xl font-bold text-indigo-600">
            {total}
          </h3>

        </div>

      </div>

    </section>
  );
});

export default CourseOverview;