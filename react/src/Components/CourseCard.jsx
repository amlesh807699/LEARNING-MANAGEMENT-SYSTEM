import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaUsers,
  FaLayerGroup,
  FaTrash,
} from "react-icons/fa";

const CourseCard = ({ course, onDelete }) => {
  const navigate = useNavigate();

  const deleteCourse = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:8080/teacher/course/${course.id}`,
        {
          withCredentials: true,
        }
      );

      alert("Course deleted successfully.");

      // Refresh course list if parent passed callback
      if (onDelete) {
        onDelete();
      } else {
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
      alert("Failed to delete course.");
    }
  };

  return (
    <div
      className="
        bg-white
        rounded-3xl
        border
        border-[#E2E8F0]
        shadow-[0_8px_24px_rgba(15,23,42,0.08)]
        overflow-hidden
        hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)]
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      {/* Thumbnail */}
      <div className="relative h-44 bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4]">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-white text-4xl">
            <FaBookOpen />
          </div>
        )}

        {/* Price */}
        <div
          className="
            absolute
            top-3
            right-3
            bg-white
            text-[#4F46E5]
            font-bold
            px-3
            py-1
            rounded-full
            text-sm
          "
        >
          ₹{course.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-lg font-bold text-[#0F172A]">
          {course.title}
        </h2>

        <p className="text-sm text-[#64748B] mt-1">
          📚 {course.category}
        </p>

        <p className="text-sm text-[#94A3B8] mt-3 line-clamp-2">
          {course.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between mt-4 text-sm text-[#64748B]">
          <div className="flex items-center gap-2">
            <FaUsers className="text-[#4F46E5]" />
            {course.enrollments?.length || 0}
          </div>

          <div className="flex items-center gap-2">
            <FaLayerGroup className="text-[#06B6D4]" />
            {course.lessons?.length || 0}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button
            onClick={() =>
              navigate(`/teacher/all-course/${course.id}/lessons`)
            }
            className="
              py-2
              rounded-xl
              bg-[#EEF2FF]
              text-[#4F46E5]
              font-semibold
              hover:bg-[#E0E7FF]
              transition
            "
          >
            Lessons
          </button>

          <button
            onClick={() =>
              navigate(`/teacher/all-course/${course.id}/lessons/add`)
            }
            className="
              py-2
              rounded-xl
              bg-[#ECFEFF]
              text-[#0891B2]
              font-semibold
              hover:bg-[#CFFAFE]
              transition
            "
          >
            Add Lesson
          </button>

          <button
            onClick={() =>
              navigate(`/teacher/all-course/${course.id}/enrollment`)
            }
            className="
              py-2
              rounded-xl
              bg-[#F5F3FF]
              text-[#7C3AED]
              font-semibold
              hover:bg-[#EDE9FE]
              transition
            "
          >
            Students
          </button>

          <button
            onClick={deleteCourse}
            className="
              flex
              items-center
              justify-center
              gap-2
              py-2
              rounded-xl
              bg-red-100
              text-red-600
              font-semibold
              hover:bg-red-200
              transition
            "
          >
            <FaTrash />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;