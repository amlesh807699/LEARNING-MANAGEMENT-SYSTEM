import React from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const StudentProfile = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      const student = {
        name: data.name,
        education: data.education,
        interests: data.interests,
      };

      formData.append(
        "student",
        new Blob([JSON.stringify(student)], {
          type: "application/json",
        })
      );

      if (data.pic?.[0]) {
        formData.append("pic", data.pic[0]);
      }

      await axios.post(
        "http://localhost:8080/student/profile",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("🎉 Profile Created Successfully");
      reset();
      navigate("/student/dashboard");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to create profile");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-6">

      {/* Blur Effects */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative w-full max-w-5xl">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col justify-center">
            <h1 className="text-5xl font-bold text-slate-900 leading-tight">
              Build Your
              <span className="block bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                Student Profile
              </span>
            </h1>

            <p className="mt-5 text-slate-600 text-lg">
              Complete your profile and start learning from expert instructors,
              premium courses, and real-world projects.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white p-5 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-indigo-600">
                  500+
                </h3>
                <p className="text-slate-500">
                  Courses
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-cyan-600">
                  20K+
                </h3>
                <p className="text-slate-500">
                  Students
                </p>
              </div>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-2xl p-8">

            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center text-white text-2xl">
                🎓
              </div>

              <h2 className="text-3xl font-bold mt-4 text-slate-900">
                Student Profile
              </h2>

              <p className="text-slate-500 mt-2">
                Fill your details to continue
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
            >
              {/* Name */}
              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  {...register("name", {
                    required: "Name is required",
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Education */}
              <div>
                <input
                  type="text"
                  placeholder="Education"
                  {...register("education", {
                    required: "Education is required",
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
                />

                {errors.education && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.education.message}
                  </p>
                )}
              </div>

              {/* Interests */}
              <div>
                <input
                  type="text"
                  placeholder="Interests (Java, Spring Boot, AI)"
                  {...register("interests", {
                    required: "Interests are required",
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
                />

                {errors.interests && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.interests.message}
                  </p>
                )}
              </div>

              {/* Image Upload */}
              <div>
                <label className="block mb-2 text-sm font-medium text-slate-700">
                  Profile Picture
                </label>

                <input
                  type="file"
                  accept="image/*"
                  {...register("pic", {
                    required: "Profile picture is required",
                  })}
                  className="w-full p-3 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 cursor-pointer"
                />

                {errors.pic && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.pic.message}
                  </p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                className="
                  w-full
                  py-3.5
                  rounded-xl
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-indigo-600
                  via-violet-600
                  to-cyan-500
                  hover:scale-[1.02]
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
              >
                🚀 Create Profile
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;