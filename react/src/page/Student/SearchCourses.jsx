import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const SearchCourses = () => {
  const [query, setQuery] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const heroRef = useRef(null);
  const searchRef = useRef(null);
  const cardsRef = useRef([]);
  const debounceRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      {
        opacity: 0,
        y: -50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }
    );

    gsap.fromTo(
      searchRef.current,
      {
        opacity: 0,
        scale: 0.9,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        delay: 0.2,
      }
    );
  }, []);

  const searchCourses = async (searchText) => {
    if (!searchText.trim()) {
      setCourses([]);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:8080/student/search?query=${encodeURIComponent(
          searchText
        )}`,
        {
          credentials: "include",
        }
      );

      if (!res.ok) {
        throw new Error("Search failed");
      }

      const data = await res.json();

      setCourses(data);

      setTimeout(() => {
        gsap.fromTo(
          cardsRef.current,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }, 50);
    } catch (err) {
      console.error(err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounce Search
  useEffect(() => {
    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      searchCourses(query);
    }, 500);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500"
      >
        <div className="max-w-7xl mx-auto px-6 py-20 text-center text-white">
          <span className="bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-sm">
            🔥 Discover Your Next Skill
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6">
            Search Courses
          </h1>

          <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
            Explore thousands of courses from expert instructors and level up
            your career.
          </p>

          {/* SEARCH BOX */}
          <div
            ref={searchRef}
            className="mt-10 max-w-3xl mx-auto"
          >
            <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-3">
              <input
                type="text"
                placeholder="Search by course, category or teacher..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl bg-white text-slate-800 outline-none text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATUS */}
      <div className="text-center py-8">
        {loading && (
          <div className="flex justify-center items-center gap-3">
            <div className="h-5 w-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-indigo-600 font-semibold">
              Searching courses...
            </p>
          </div>
        )}

        {!loading &&
          query &&
          courses.length === 0 && (
            <p className="text-slate-500 text-lg">
              No courses found 😔
            </p>
          )}
      </div>

      {/* RESULTS */}
      {courses.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-slate-900">
              Search Results
            </h2>

            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-medium">
              {courses.length} Courses Found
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

                  <div className="absolute top-4 right-4 bg-white text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold shadow">
                    ₹{course.price}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-1">
                    {course.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {course.description}
                  </p>

                  <div className="flex justify-between items-center mt-5 text-sm">
                    <span className="text-slate-500">
                      👨‍🏫 {course.teacher?.name}
                    </span>

                    <span className="text-yellow-500 font-semibold">
                      ⭐ 4.9
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/student/all-course/${course.id}`)
                    }
                    className="w-full mt-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-[1.02] transition"
                  >
                    View Course →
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

export default SearchCourses;