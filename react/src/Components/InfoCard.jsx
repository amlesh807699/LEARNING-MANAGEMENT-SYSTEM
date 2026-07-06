import { memo } from "react";

const InfoCard = memo(
  ({
    title,
    items,
    gradient = false,
  }) => {
    return (
      <div
        className={
          gradient
            ? "bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 rounded-3xl p-8 text-white shadow-2xl"
            : "bg-white rounded-3xl p-6 shadow-lg border border-slate-100"
        }
      >
        <h3 className="text-xl font-bold mb-4">
          {title}
        </h3>

        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default InfoCard;