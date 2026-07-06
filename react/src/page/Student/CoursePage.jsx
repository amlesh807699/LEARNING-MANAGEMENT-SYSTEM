import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import gsap from "gsap";

export default function CoursePage() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const heroRef = useRef(null);
  const cardsRef = useRef([]);

  // ---------------- FETCH COURSE ----------------
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/student/courses/${id}`,
          { credentials: "include" }
        );

        if (!res.ok) throw new Error();

        const data = await res.json();
        setCourse(data);
      } catch {
        setError("Course not found");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  // ---------------- ANIMATION ----------------
  useEffect(() => {
    if (!loading && course) {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 }
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 }
      );
    }
  }, [loading, course]);

  // ---------------- ENROLL ----------------
  const enroll = async () => {
    try {
      setEnrolling(true);
      setError("");
      setSuccess("");

      await axios.post(
        `http://localhost:8080/student/courses/${id}/enroll`,
        {},
        { withCredentials: true }
      );

      setSuccess("Enrolled successfully");
    } catch (err) {
      const status = err.response?.status;

      if (status === 409) {
        setError("You are already enrolled in this course");
      } else if (status === 404) {
        setError("Course not found");
      } else {
        setError("Enrollment failed create profile");
      }
    } finally {
      setEnrolling(false);
    }
  };

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-2xl font-bold animate-pulse">
          Loading Course...
        </h1>
      </div>
    );
  }

  // ---------------- ERROR ----------------
  if (!course) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-red-500 text-2xl">{error}</h1>
      </div>
    );
  }

  const isEnrolled = course.enrolled === true;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div className="text-white">
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
                🚀 Premium Course
              </span>

              <h1 className="text-5xl font-bold mt-6">
                {course.title}
              </h1>

              <p className="mt-5 text-lg text-indigo-100">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-white/10 px-5 py-3 rounded-xl">
                  📂 {course.category}
                </div>

                <div className="bg-white/10 px-5 py-3 rounded-xl">
                  💰 ₹{course.price}
                </div>
              </div>

              {/* SUCCESS / ERROR */}
              {success && (
                <p className="mt-4 text-green-200">{success}</p>
              )}

              {error && (
                <p className="mt-4 text-red-200">{error}</p>
              )}

              {/* ENROLL BUTTON */}
              <button
                onClick={enroll}
                disabled={isEnrolled || enrolling}
                className={`mt-8 px-8 py-4 rounded-2xl font-semibold transition ${
                  isEnrolled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-white text-indigo-600 hover:scale-105"
                }`}
              >
                {isEnrolled
                  ? "Already Enrolled"
                  : enrolling
                  ? "Enrolling..."
                  : "Enroll Now →"}
              </button>
            </div>

            <div>
              <img
                src={
                  course.thumbnail ||
                  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                }
                alt={course.title}
                className="w-full h-[400px] object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-6">

          {[
            {
              icon: "🎓",
              title: "Students",
              value: course.enrollments?.length || 0,
            },
            {
              icon: "📚",
              title: "Lessons",
              value: course.lessons?.length || 0,
            },
            { icon: "⭐", title: "Rating", value: "4.9" },
            { icon: "🏆", title: "Certificate", value: "Yes" },
          ].map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-white p-6 rounded-3xl shadow-lg"
            >
              <div className="text-5xl">{item.icon}</div>
              <h3 className="text-3xl font-bold mt-4">
                {item.value}
              </h3>
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}