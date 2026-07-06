import { memo } from "react";

const LessonTips = memo(() => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 rounded-3xl p-8 text-white shadow-2xl">
      <h2 className="text-2xl font-bold mb-3">
        📚 Lesson Tips
      </h2>

      <ul className="space-y-4 text-white/90">
        <li>✅ Use descriptive lesson titles</li>
        <li>✅ Keep content easy to understand</li>
        <li>✅ Upload high quality videos</li>
        <li>✅ Add practical examples</li>
        <li>✅ Keep lessons structured</li>
      </ul>
    </div>
  );
});

export default LessonTips;