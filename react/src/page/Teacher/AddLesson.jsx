import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";

const AddLesson = () => {
  const { courseid } = useParams();
  const navigate = useNavigate();

  const pageRef = useRef(null);

  const [lesson, setLesson] = useState({
    title: "",
    content: "",
  });

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      pageRef.current,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }
    );
  }, []);

  const addLesson = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append(
        "lesson",
        new Blob([JSON.stringify(lesson)], {
          type: "application/json",
        })
      );

      if (video) {
        formData.append("video", video);
      }

      await axios.post(
        `http://localhost:8080/teacher/course/${courseid}/lesson`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ Lesson Added Successfully");

      navigate(
        `/teacher/all-course/${courseid}/lessons`
      );
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data ||
          "Failed to add lesson"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 relative">
      {/* Background */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl" />

      <div
        ref={pageRef}
        className="relative z-10 max-w-7xl mx-auto px-6 py-10"
      >
        {/* HERO */}
        <div className="mb-10">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm">
            🚀 LMS LESSON CREATOR
          </span>

          <h1 className="mt-5 text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
            Create
            <br />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
              Amazing Lessons
            </span>
          </h1>

          <p className="mt-5 text-lg text-slate-600 max-w-3xl">
            Build engaging lessons, upload videos,
            organize course content and deliver a
            premium learning experience for your
            students.
          </p>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-4 gap-5 mb-10">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
            <h3 className="text-3xl font-bold text-indigo-600">
              12
            </h3>
            <p className="text-slate-500 mt-1">
              Lessons Created
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
            <h3 className="text-3xl font-bold text-cyan-600">
              245
            </h3>
            <p className="text-slate-500 mt-1">
              Students
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
            <h3 className="text-3xl font-bold text-violet-600">
              4.9
            </h3>
            <p className="text-slate-500 mt-1">
              Rating
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
            <h3 className="text-3xl font-bold text-green-600">
              95%
            </h3>
            <p className="text-slate-500 mt-1">
              Completion
            </p>
          </div>
        </div>

        {/* MAIN */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* LEFT PANEL */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 rounded-3xl p-8 text-white shadow-2xl">
              <h2 className="text-2xl font-bold mb-3">
                📚 Lesson Tips
              </h2>

              <ul className="space-y-4 text-white/90">
                <li>
                  ✅ Use descriptive lesson titles
                </li>
                <li>
                  ✅ Keep content easy to understand
                </li>
                <li>
                  ✅ Upload high quality videos
                </li>
                <li>
                  ✅ Add practical examples
                </li>
                <li>
                  ✅ Keep lessons structured
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                🎯 Content Checklist
              </h3>

              <div className="space-y-3 text-slate-600">
                <p>☑ Lesson title added</p>
                <p>☑ Detailed explanation</p>
                <p>☑ Video attachment</p>
                <p>☑ Student friendly content</p>
                <p>☑ Final review</p>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 p-8 text-white">
                <h2 className="text-3xl font-bold">
                  ✨ New Lesson
                </h2>

                <p className="mt-2 opacity-90">
                  Add engaging content for your
                  students
                </p>
              </div>

              <form
                onSubmit={addLesson}
                className="p-8 space-y-6"
              >
                {/* TITLE */}
                <div>
                  <label className="block font-semibold text-slate-700 mb-2">
                    Lesson Title
                  </label>

                  <input
                    type="text"
                    value={lesson.title}
                    onChange={(e) =>
                      setLesson({
                        ...lesson,
                        title: e.target.value,
                      })
                    }
                    placeholder="Enter lesson title..."
                    required
                    className="
                      w-full
                      px-5
                      py-4
                      rounded-2xl
                      border
                      border-slate-200
                      focus:outline-none
                      focus:ring-4
                      focus:ring-indigo-100
                      focus:border-indigo-500
                    "
                  />
                </div>

                {/* CONTENT */}
                <div>
                  <label className="block font-semibold text-slate-700 mb-2">
                    Lesson Content
                  </label>

                  <textarea
                    rows={8}
                    value={lesson.content}
                    onChange={(e) =>
                      setLesson({
                        ...lesson,
                        content: e.target.value,
                      })
                    }
                    placeholder="Write detailed lesson content..."
                    required
                    className="
                      w-full
                      px-5
                      py-4
                      rounded-2xl
                      border
                      border-slate-200
                      resize-none
                      focus:outline-none
                      focus:ring-4
                      focus:ring-indigo-100
                      focus:border-indigo-500
                    "
                  />
                </div>

                {/* VIDEO */}
                <div>
                  <label className="block font-semibold text-slate-700 mb-3">
                    Upload Video
                  </label>

                  <label
                    className="
                      block
                      border-2
                      border-dashed
                      border-indigo-300
                      rounded-3xl
                      p-10
                      text-center
                      cursor-pointer
                      hover:bg-indigo-50
                      transition
                    "
                  >
                    <div className="text-6xl mb-3">
                      🎥
                    </div>

                    <h3 className="font-bold text-slate-800">
                      Drop video here
                    </h3>

                    <p className="text-slate-500 mt-2">
                      Click to browse files
                    </p>

                    {video && (
                      <div className="mt-4 inline-block bg-green-100 text-green-700 px-4 py-2 rounded-xl font-medium">
                        {video.name}
                      </div>
                    )}

                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) =>
                        setVideo(
                          e.target.files?.[0]
                        )
                      }
                    />
                  </label>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="
                      flex-1
                      py-4
                      rounded-2xl
                      text-white
                      font-bold
                      bg-gradient-to-r
                      from-indigo-600
                      via-violet-600
                      to-cyan-500
                      hover:scale-[1.02]
                      transition-all
                      shadow-xl
                    "
                  >
                    {loading
                      ? "Saving..."
                      : "🚀 Publish Lesson"}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="
                      px-8
                      py-4
                      rounded-2xl
                      border
                      border-slate-200
                      bg-white
                      hover:bg-slate-50
                      font-semibold
                    "
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddLesson;