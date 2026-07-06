import { memo } from "react";
import {
  FaBookOpen,
  FaGraduationCap,
} from "react-icons/fa";

const CoursePreview = memo(
  ({ title, category, description, price }) => {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-6">

        <div className="h-40 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center">
          <FaBookOpen
            size={40}
            className="text-white"
          />
        </div>

        <span className="mt-4 inline-block bg-indigo-100 px-3 py-1 rounded-full text-sm">
          {category || "Category"}
        </span>

        <h2 className="mt-3 text-xl font-bold">
          {title || "Course Title"}
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          {description || "Preview description"}
        </p>

        <div className="mt-4 flex justify-between">
          <span className="flex items-center gap-2">
            <FaGraduationCap />
            LMS
          </span>

          <span className="text-indigo-600 font-bold">
            ₹{price || 0}
          </span>
        </div>
      </div>
    );
  }
);

export default CoursePreview;