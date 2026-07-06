import { memo } from "react";
import LessonCard from "./LessonCard";

const LessonGrid = memo(
  ({ lessons }) => {
    return (
      <div className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {lessons.map(
          (lesson, index) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              index={index}
            />
          )
        )}

      </div>
    );
  }
);

export default LessonGrid;