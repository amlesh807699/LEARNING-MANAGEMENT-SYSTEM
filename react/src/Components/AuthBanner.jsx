import React from "react";

const AuthBanner = () => {
  return (
    <div
      className="
        hidden
        lg:flex
        lg:w-[430px]
        rounded-3xl
        bg-gradient-to-br
        from-indigo-600
        via-violet-600
        to-cyan-500
        text-white
        p-10
        shadow-2xl
        flex-col
        justify-center
      "
    >
      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-bold mb-8">
        LMS
      </div>

      <h1 className="text-5xl font-bold leading-tight">
        Learn.
        <br />
        Teach.
        <br />
        Grow.
      </h1>

      <p className="mt-6 text-white/90 leading-relaxed">
        Join thousands of students and teachers building the future of
        online education.
      </p>

      <div className="mt-10 space-y-5">

        


        

      </div>
    </div>
  );
};

export default AuthBanner;