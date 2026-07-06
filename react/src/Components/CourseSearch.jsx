import { memo } from "react";

const CourseSearch = memo(
  ({ search, setSearch }) => {
    return (
      <input
        type="text"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        placeholder="🔍 Search courses..."
        className="w-full md:w-[500px] px-5 py-4 rounded-2xl border"
      />
    );
  }
);

export default CourseSearch;