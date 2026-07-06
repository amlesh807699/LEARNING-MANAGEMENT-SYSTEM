import { memo } from "react";

const LessonChecklist = memo(() => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
      <h3 className="text-xl font-bold mb-4">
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
  );
});

export default LessonChecklist;