import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/student/my-courses",
          {
            credentials: "include",
          }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch courses");
        }

        const data = await res.json();
        setCourses(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, []);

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
        cardsRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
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
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      
      {/* HERO */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500">
        <div
          ref={headingRef}
          className="max-w-7xl mx-auto px-6 py-20 text-white"
        >
          <span className="bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-sm">
            🎓 Student Learning Space
          </span>

          <h1 className="text-5xl font-bold mt-6">
            My Enrolled Courses
          </h1>

          <p className="mt-4 text-indigo-100 text-lg max-w-2xl">
            Continue your learning journey and track your enrolled courses.
          </p>

          <div className="mt-8 flex gap-4">
            <div className="bg-white/15 backdrop-blur-md px-5 py-3 rounded-2xl">
              📚 {courses.length} Courses
            </div>

            <div className="bg-white/15 backdrop-blur-md px-5 py-3 rounded-2xl">
              🚀 Keep Learning
            </div>
          </div>
        </div>
      </section>

      {/* EMPTY STATE */}
      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="text-8xl">📚</div>

          <h2 className="text-3xl font-bold mt-6 text-slate-800">
            No Courses Yet
          </h2>

          <p className="text-slate-500 mt-3">
            Start learning by enrolling in a course.
          </p>

          <button
            onClick={() => navigate("/student/course/search")}
            className="mt-8 px-8 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Browse Courses
          </button>
        </div>
      ) : (
        <section className="max-w-7xl mx-auto px-6 py-16">
          
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">
              Continue Learning
            </h2>

            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-medium">
              {courses.length} Enrolled
            </span>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={course.id}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* THUMBNAIL */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={
                      course.thumbnail ||
                      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                    }
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ENROLLED
                  </div>

                  <div className="absolute top-4 right-4 bg-white text-indigo-600 px-3 py-1 rounded-full text-sm font-bold shadow">
                    📂 {course.category}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-1">
                    {course.title}
                  </h3>

                  <p className="mt-3 text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {course.description}
                  </p>

                  {/* Progress */}
                  <div className="mt-5">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-500">
                        Learning Progress
                      </span>
                      <span className="font-semibold text-indigo-600">
                        65%
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 h-2 rounded-full w-[65%]"></div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
  navigate(`/student/course/${course.id}/lessons`)
}
                    className="w-full mt-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-[1.02] transition"
                  >
                    Continue Learning →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MyCourses;