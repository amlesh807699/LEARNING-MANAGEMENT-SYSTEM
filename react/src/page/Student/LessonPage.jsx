import { useEffect, useState, useRef } from "react";
import { useLocation,useParams ,useNavigate } from "react-router-dom";
import gsap from "gsap";

const LessonsPage = () => {
  const navigate = useNavigate();

  const { courseId } = useParams();

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  const headingRef = useRef(null);
  const lessonRefs = useRef([]);

  useEffect(() => {
    if (!courseId) return;

    const fetchLessons = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/student/courses/${courseId}/lessons`,
          {
            credentials: "include",
          }
        );

        if (!res.ok) throw new Error("Failed to fetch lessons");

        const data = await res.json();
        setLessons(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [courseId]);

  useEffect(() => {
    if (!loading) {
      gsap.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: -40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        }
      );

      gsap.fromTo(
        lessonRefs.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
        }
      );
    }
  }, [loading]);

  if (!courseId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-red-500 text-xl font-semibold">
          Course Not Selected
        </h2>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-indigo-600 animate-pulse">
          Loading Lessons...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      {/* HERO */}
<section
  ref={headingRef}
  className="
    relative
    overflow-hidden
    bg-gradient-to-br
    from-slate-900
    via-indigo-900
    to-purple-900
  "
>
  <div className="absolute inset-0">
    <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-[120px]" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/20 blur-[120px]" />
  </div>

  <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">

    <div className="inline-flex px-5 py-2 rounded-full bg-white/10 backdrop-blur-md text-white mb-6">
      🚀 Professional Learning Experience
    </div>

    <h1 className="text-6xl md:text-7xl font-black text-white">
      Course Lessons
    </h1>

    <p className="mt-6 text-xl text-slate-300 max-w-3xl mx-auto">
      Master every concept through structured lessons,
      practical projects and real-world implementations.
    </p>

  </div>
</section>
      {/* LESSONS */}
     <section className="max-w-7xl mx-auto px-6 py-20">

  <div className="flex items-center justify-between mb-12">
    <div>
      <h2 className="text-4xl font-bold text-slate-900">
        Course Curriculum
      </h2>

      <p className="text-slate-500 mt-2">
        Follow lessons in sequence and complete the course.
      </p>
    </div>

    <div className="hidden md:flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-lg">
      <span className="text-2xl">🎯</span>
      <div>
        <h4 className="font-bold">{lessons.length} Lessons</h4>
        <p className="text-sm text-slate-500">
          Structured Learning Path
        </p>
      </div>
    </div>
  </div>

  <div className="space-y-8">

    {lessons.map((lesson, index) => (
      <div
        key={lesson.id}
        ref={(el) => (lessonRefs.current[index] = el)}
        className="
          relative
          group
          bg-white/80
          backdrop-blur-xl
          rounded-[32px]
          border border-white
          shadow-xl
          overflow-hidden
          transition-all
          duration-500
          hover:-translate-y-2
          hover:shadow-2xl
        "
      >
        {/* Gradient Top */}
        <div className="h-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500" />

        <div className="p-8">

          <div className="flex flex-col lg:flex-row gap-8">

            {/* Lesson Number */}
            <div className="flex-shrink-0">
              <div
                className="
                  w-20 h-20
                  rounded-3xl
                  bg-gradient-to-r
                  from-indigo-600
                  via-violet-600
                  to-cyan-500
                  flex
                  items-center
                  justify-center
                  text-white
                  text-3xl
                  font-bold
                  shadow-lg
                "
              >
                {index + 1}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">

              <div className="flex flex-wrap gap-3 mb-4">

                <span className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold">
                  📖 Lesson
                </span>

                <span className="bg-emerald-100 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold">
                  Beginner Friendly
                </span>

              </div>

              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                {lesson.title}
              </h3>

              <p className="text-slate-600 text-lg leading-8">
                {lesson.content
                  ? lesson.content.substring(0, 180) + "..."
                  : "Learn important concepts and real-world practical implementation in this lesson."}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <button
                  onClick={() =>
                    navigate(`/student/lesson/${lesson.id}`)
                  }
                  className="
                    px-8
                    py-4
                    rounded-2xl
                    font-semibold
                    text-white
                    bg-gradient-to-r
                    from-indigo-600
                    via-violet-600
                    to-cyan-500
                    hover:scale-105
                    transition-all
                    duration-300
                    shadow-lg
                  "
                >
                  Start Lesson →
                </button>

                <button
                  className="
                    px-8
                    py-4
                    rounded-2xl
                    border
                    border-slate-200
                    hover:bg-slate-50
                    transition-all
                  "
                >
                  Preview
                </button>

              </div>
            </div>

            {/* Right Stats */}
            <div className="lg:w-72">

              <div className="bg-slate-50 rounded-3xl p-6">

                <h4 className="font-bold text-slate-900 mb-5">
                  Lesson Details
                </h4>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span className="text-slate-500">
                      Difficulty
                    </span>

                    <span className="font-semibold">
                      Easy
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">
                      Duration
                    </span>

                    <span className="font-semibold">
                      15 min
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">
                      Status
                    </span>

                    <span className="text-emerald-600 font-semibold">
                      Available
                    </span>
                  </div>

                </div>

                <div className="mt-6">

                  <div className="flex justify-between mb-2 text-sm">
                    <span>Progress</span>
                    <span>0%</span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-200">
                    <div className="w-0 h-3 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500" />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    ))}

  </div>
</section>
    </div>
  );
};

export default LessonsPage;