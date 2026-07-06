import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import gsap from "gsap";

const CourseLessons = () => {
  const { courseid } = useParams();

  const [lessons, setLessons] = useState([]);
  const cardsRef = useRef([]);

  useEffect(() => {
    if (courseid) fetchLessons();
  }, [courseid]);

  useEffect(() => {
    if (lessons.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    }
  }, [lessons]);

  const fetchLessons = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/teacher/course/${courseid}/lessons`,
        { withCredentials: true }
      );
      setLessons(res.data);
    } catch (err) {
      alert("❌ Failed to load lessons");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      {/* HEADER */}
      <div className="relative text-center py-14 px-6 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 opacity-10" />

        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
          📘 Course Lessons
        </h1>

        <p className="mt-3 text-slate-600 text-lg">
          Learn step-by-step with structured videos & notes
        </p>

        {/* STATS */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <div className="px-5 py-2 bg-white shadow-md rounded-full border text-sm">
            📚 Lessons: <b>{lessons.length}</b>
          </div>

          <div className="px-5 py-2 bg-white shadow-md rounded-full border text-sm">
            🎯 Level: Beginner → Advanced
          </div>
        </div>
      </div>

      {/* EMPTY STATE */}
      {lessons.length === 0 && (
        <div className="text-center mt-20">
          <div className="text-5xl">📭</div>
          <p className="text-slate-500 mt-4 text-lg">
            No lessons found
          </p>
        </div>
      )}

      {/* GRID */}
      <div className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {lessons.map((lesson, index) => (
          <div
            key={lesson.id}
            ref={(el) => (cardsRef.current[index] = el)}
            className="group relative bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg hover:shadow-2xl rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
          >

            {/* glow background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition" />

            <div className="relative p-5">

              {/* TOP BAR */}
              <div className="flex items-center justify-between mb-3">

                <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md">
                  Lesson {index + 1}
                </span>

                <span className="text-xs text-slate-400">
                  🎬 Video
                </span>

              </div>

              {/* TITLE */}
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">
                {lesson.title}
              </h3>

              {/* CONTENT */}
              <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                {lesson.content}
              </p>

              {/* VIDEO */}
              {lesson.videoUrl && (
                <div className="mt-4 rounded-2xl overflow-hidden border shadow-md group-hover:shadow-xl transition">
                  <video
                    src={lesson.videoUrl}
                    controls
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}

              {/* ACTIONS */}
              <div className="mt-5 flex items-center justify-between">

                <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-medium shadow-md hover:scale-105 transition">
                  ▶ Play
                </button>

                <button className="text-sm text-slate-500 hover:text-indigo-600">
                  View Details →
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default CourseLessons;