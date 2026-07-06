const PageHeader = ({
  badge,
  title,
  description,
  total,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500">

      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 text-white">

        {badge && (
          <span className="bg-white/20 px-5 py-2 rounded-full text-sm">
            {badge}
          </span>
        )}

        <h1 className="text-5xl md:text-6xl font-bold mt-6">
          {title}
        </h1>

        {description && (
          <p className="mt-6 text-lg text-indigo-100 max-w-3xl">
            {description}
          </p>
        )}

        {typeof total === "number" && (
          <div className="mt-8">

            <span className="bg-white/20 px-5 py-3 rounded-full">
              Total : {total}
            </span>

          </div>
        )}

      </div>

    </section>
  );
};

export default PageHeader;