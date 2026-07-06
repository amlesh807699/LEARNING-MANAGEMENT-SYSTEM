import { memo } from "react";

const InfoSection = memo(
  ({ title, description }) => {
    return (
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-3xl font-bold mb-4">
            {title}
          </h2>

          <p className="text-slate-600 leading-8 text-lg">
            {description}
          </p>

        </div>

      </section>
    );
  }
);

export default InfoSection;