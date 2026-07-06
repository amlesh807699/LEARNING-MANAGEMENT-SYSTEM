import { memo } from "react";

const LessonHeader = memo(
  ({ totalLessons }) => {
    return (
      <div className="relative text-center py-14 px-6 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 opacity-10" />

        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
          📘 Course Lessons
        </h1>

        <p className="mt-3 text-slate-600 text-lg">
          Learn step-by-step with structured videos & notes
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">

          <div className="px-5 py-2 bg-white shadow-md rounded-full border text-sm">
            📚 Lessons: <b>{totalLessons}</b>
          </div>

          <div className="px-5 py-2 bg-white shadow-md rounded-full border text-sm">
            🎯 Level: Beginner → Advanced
          </div>

        </div>

      </div>
    );
  }
);

export default LessonHeader;