import { memo } from "react";

const CourseTips = memo(() => {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <h2 className="text-3xl font-bold mb-4">
          🎯 Course Management Tips
        </h2>

        <p className="text-slate-600">
          Keep course titles clear,
          organize lessons logically
          and update content regularly.
        </p>

      </div>

    </section>
  );
});

export default CourseTips;