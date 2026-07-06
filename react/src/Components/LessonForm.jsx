import { memo } from "react";
import VideoUpload from "./VideoUpload";

const LessonForm = memo(
  ({
    lesson,
    setLesson,
    video,
    handleVideoChange,
    addLesson,
    loading,
    navigate,
  }) => {
    return (
      <form
        onSubmit={addLesson}
        className="p-8 space-y-6"
      >
        <input
          type="text"
          required
          value={lesson.title}
          placeholder="Lesson Title"
          onChange={(e) =>
            setLesson((prev) => ({
              ...prev,
              title: e.target.value,
            }))
          }
          className="w-full px-5 py-4 rounded-2xl border"
        />

        <textarea
          rows={8}
          required
          value={lesson.content}
          placeholder="Lesson Content"
          onChange={(e) =>
            setLesson((prev) => ({
              ...prev,
              content: e.target.value,
            }))
          }
          className="w-full px-5 py-4 rounded-2xl border"
        />

        <VideoUpload
          video={video}
          handleVideoChange={handleVideoChange}
        />

        <div className="flex gap-4">
          <button
            disabled={loading}
            className="flex-1 py-4 rounded-2xl text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500"
          >
            {loading
              ? "Saving..."
              : "🚀 Publish Lesson"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-8 py-4 rounded-2xl border"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }
);

export default LessonForm;