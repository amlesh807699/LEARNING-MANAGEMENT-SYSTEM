import { memo } from "react";
import CourseCard from "./CourseCard";

const CourseList = memo(
  ({ courses }) => {
    return (
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}

      </div>
    );
  }
);

export default CourseList;