import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";

const LessonDetails = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/student/lesson/${lessonId}`,
          {
            credentials: "include",
          }
        );

        if (!res.ok) {
          throw new Error("Failed to load lesson");
        }

        const data = await res.json();
        setLesson(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [lessonId]);

  useEffect(() => {
    if (!loading && lesson) {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: -40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        }
      );

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
        }
      );
    }
  }, [loading, lesson]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold text-red-500">
          Lesson Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      
      {/* Hero */}
      <section
        ref={heroRef}
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500"
      >
        <div className="max-w-6xl mx-auto px-6 py-20 text-white">

          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            📖 Lesson
          </span>

          <h1 className="text-5xl font-bold mt-6">
            {lesson.title}
          </h1>

          <p className="mt-4 text-indigo-100 text-lg">
            Complete this lesson and move one step closer to mastery.
          </p>

        </div>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        <div
          ref={contentRef}
          className="bg-white rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Lesson Content
          </h2>

          <div className="prose max-w-none">
            <p className="text-slate-700 text-lg leading-8 whitespace-pre-line">
              {lesson.content}
            </p>
          </div>

          {/* Video */}
          {lesson.videoUrl && (
            <div className="mt-10">
              <h3 className="text-2xl font-bold mb-4">
                🎥 Lesson Video
              </h3>

              <video
                controls
                className="w-full rounded-2xl shadow-lg"
              >
                <source
                  src={lesson.videoUrl}
                  type="video/mp4"
                />
              </video>
            </div>
          )}

          <div className="mt-10 flex gap-4">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 rounded-xl bg-slate-200 hover:bg-slate-300"
            >
              ← Back
            </button>

            <button
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Mark Complete ✓
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LessonDetails;