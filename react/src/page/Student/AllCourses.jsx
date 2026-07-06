import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";

const AllCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const cardsRef = useRef([]);

  const handleNavigate = useCallback(
    (id) => {
      navigate(`/student/all-courses/${id}`);
    },
    [navigate]
  );

  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      try {
        const res = await fetch(
          "http://localhost:8080/student/courses",
          {
            method: "GET",
            credentials: "include",
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch courses");
        }

        const data = await res.json();
      
        console.log(data)
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (loading || courses.length === 0) return;

    const animateCards = async () => {
      const { default: gsap } = await import("gsap");

      gsap.fromTo(
        cardsRef.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    };

    animateCards();
  }, [loading, courses]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-semibold text-slate-600 animate-pulse">
          Loading Courses...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <span className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-600 font-medium">
            🚀 Learn From Industry Experts
          </span>

          <h1 className="mt-6 text-5xl font-bold text-slate-900">
            Explore Premium
            <span className="block bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
              Online Courses
            </span>
          </h1>

          <p className="mt-5 text-slate-600 max-w-2xl mx-auto text-lg">
            Master modern technologies, build real-world projects, and accelerate
            your career with expert-led courses.
          </p>
        </div>
      </div>

      {/* Courses */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              📚 Available Courses
            </h2>

            <p className="text-slate-500 mt-2">
              {courses.length} Courses Available
            </p>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <h3 className="text-2xl font-semibold text-slate-700">
              No Courses Available
            </h3>

            <p className="text-slate-500 mt-2">
              New courses will be added soon.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={course.id}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-slate-100"
              >
                {/* Thumbnail */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={
                      course.thumbnail ||
                      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop"
                    }
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-indigo-600">
                      {course.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <span className="bg-indigo-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                      ₹{course.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 line-clamp-1">
                    {course.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed line-clamp-3 min-h-[75px]">
                    {course.description}
                  </p>

                

                  <button
                    onClick={() => handleNavigate(course.id)}
                    className="mt-6 w-full py-3.5 rounded-2xl text-white font-semibold bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                  >
                    View Course →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllCourses;