import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const actionsRef = useRef([]);

  // FETCH PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:8080/student/profile", {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch profile");

        const data = await res.json();
        setStudent(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // GSAP ANIMATION
  useEffect(() => {
    if (!loading && student) {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: -40 },
        { opacity: 1, y: 0, duration: 0.8 }
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 }
      );

      gsap.fromTo(
        actionsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.3 }
      );
    }
  }, [loading, student]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500"
      >
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 text-white">
          <span className="bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-sm">
            🎓 Student Dashboard
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Welcome Back, {student?.name} 👋
          </h1>

          <p className="mt-4 text-lg text-indigo-100">
            Continue learning and achieve your career goals.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <span className="bg-white/15 px-4 py-2 rounded-xl backdrop-blur">
              🎓 {student?.education}
            </span>

            <span className="bg-white/15 px-4 py-2 rounded-xl backdrop-blur">
              💡 {student?.interests}
            </span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-6">

          <div ref={(el) => (cardsRef.current[0] = el)} className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="text-4xl mb-3">📚</div>
            <h2 className="text-3xl font-bold text-indigo-600">
              {student?.totalEnrolledCourses ?? 0}
            </h2>
            <p className="text-slate-500 mt-2">Enrolled Courses</p>
          </div>

          <div ref={(el) => (cardsRef.current[1] = el)} className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="text-4xl mb-3">🏆</div>
            <h2 className="text-3xl font-bold text-green-600">
              {student?.completedCourses ?? 0}
            </h2>
            <p className="text-slate-500 mt-2">Completed Courses</p>
          </div>

          <div ref={(el) => (cardsRef.current[2] = el)} className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="text-4xl mb-3">⭐</div>
            <h2 className="text-3xl font-bold text-yellow-500">4.9</h2>
            <p className="text-slate-500 mt-2">Learning Rating</p>
          </div>

          <div ref={(el) => (cardsRef.current[3] = el)} className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="text-4xl mb-3">🚀</div>
            <h2 className="text-3xl font-bold text-purple-600">85%</h2>
            <p className="text-slate-500 mt-2">Progress Score</p>
          </div>

        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Browse Courses */}
          <button
            ref={(el) => (actionsRef.current[0] = el)}
            onClick={() => navigate("/student/course/search")}
            className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-left"
          >
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-xl font-bold">Browse Courses</h3>
            <p className="text-slate-500 mt-2">
              Explore new skills and learning paths.
            </p>
          </button>

          {/* My Courses */}
          <button
            ref={(el) => (actionsRef.current[1] = el)}
            onClick={() => navigate("/student/mycourse")}
            className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-left"
          >
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-xl font-bold">My Courses</h3>
            <p className="text-slate-500 mt-2">
              Continue your enrolled courses.
            </p>
          </button>

          {/* Profile */}
          <button
            ref={(el) => (actionsRef.current[2] = el)}
            onClick={() => navigate("/student/profile")}
            className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-left"
          >
            <div className="text-5xl mb-4">🙍</div>
            <h3 className="text-xl font-bold">My Profile</h3>
            <p className="text-slate-500 mt-2">
              Manage your personal information.
            </p>
          </button>

        </div>
      </section>

      {/* MOTIVATION */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 rounded-[32px] p-10 text-white shadow-2xl">
          <h2 className="text-4xl font-bold">Keep Learning 🚀</h2>

          <p className="mt-4 text-indigo-100 max-w-2xl">
            Every lesson completed brings you closer to your dream job.
            Stay consistent, practice daily, and build real-world skills.
          </p>

          <button
            onClick={() => navigate("/student/all-courses")}
            className="mt-8 bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
          >
            Explore More Courses →
          </button>
        </div>
      </section>

    </div>
  );
};

export default StudentDashboard;