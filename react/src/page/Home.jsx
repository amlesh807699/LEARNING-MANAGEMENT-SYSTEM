import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current.forEach((section) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 80,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-900">

      {/* 1 HERO */}
      <section
        ref={addToRefs}
        className="text-center py-24 px-6 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white"
      >
        <h1 className="text-5xl md:text-6xl font-bold">
          Learn Skills That Get You Hired
        </h1>

        <p className="mt-5 text-lg opacity-90 max-w-2xl mx-auto">
          Master in-demand skills with real projects, expert mentors, and career-focused learning paths.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:scale-105 transition">
            Get Started
          </button>
          <button className="px-6 py-3 border border-white rounded-xl">
            Browse Courses
          </button>
        </div>
      </section>

      {/* 2 STATS */}
      <section
        ref={addToRefs}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6 py-14"
      >
        {[
          { label: "Students", value: "25K+" },
          { label: "Courses", value: "350+" },
          { label: "Teachers", value: "120+" },
          { label: "Success Rate", value: "96%" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white shadow-lg rounded-2xl p-6 text-center hover:-translate-y-2 transition"
          >
            <h2 className="text-3xl font-bold text-indigo-600">{item.value}</h2>
            <p className="text-slate-600">{item.label}</p>
          </div>
        ))}
      </section>

      {/* 3 COURSES */}
      <section
        ref={addToRefs}
        className="px-6 py-16 max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-10">
          🔥 Featured Courses
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition"
            >
              <div className="h-40 bg-gradient-to-r from-indigo-500 to-cyan-500"></div>
              <div className="p-5">
                <h3 className="font-bold text-lg">Full Stack Development</h3>
                <p className="text-sm text-slate-500 mt-1">
                  React + Node + MongoDB
                </p>

                <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-xl">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 INSTRUCTORS */}
      <section
        ref={addToRefs}
        className="px-6 py-16 bg-slate-50"
      >
        <h2 className="text-3xl font-bold text-center mb-10">
          👨‍🏫 Top Instructors
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[1,2,3,4].map((i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl text-center shadow hover:scale-105 transition"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"></div>
              <h3 className="mt-4 font-semibold">Instructor Name</h3>
              <p className="text-sm text-slate-500">Expert</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 FEATURES */}
      <section ref={addToRefs} className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-5 gap-4">
          {["Expert", "Projects", "Certificates", "Job Support", "Lifetime"].map((f,i)=>(
            <div key={i} className="bg-white p-5 rounded-xl shadow text-center">
              {f}
            </div>
          ))}
        </div>
      </section>

      {/* 6 CTA */}
      <section
        ref={addToRefs}
        className="py-20 text-center bg-gradient-to-r from-indigo-600 to-cyan-500 text-white"
      >
        <h2 className="text-4xl font-bold">Start Learning Today</h2>
        <p className="mt-3 opacity-90">
          Join thousands of students already learning
        </p>

        <button className="mt-6 px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold">
          Sign Up Now
        </button>
      </section>

    </div>
  );
};

export default Home;