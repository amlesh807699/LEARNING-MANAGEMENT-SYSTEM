import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AuthBanner from "../Components/AuthBanner";
import { Link, useNavigate } from "react-router-dom";
const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate=useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

 const onSubmit = async (data) => {
  try {
    const res = await axios.post(
      "http://localhost:8080/auth/register",
      {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      }
    );

    alert(
      "Registration successful. Please check your email and click the verification link."
    );

    navigate("/login");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data || "Registration Failed"
    );
  }
};

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      {/* Background Blur */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl w-full">
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Left Banner */}
          <AuthBanner />

          {/* Register Card */}
          <div className="flex-1 flex">
            <div
              className="
                w-full
                bg-white
                rounded-3xl
                border
                border-slate-200
                shadow-2xl
                p-8
                flex
                flex-col
                justify-center
              "
            >
              {/* Mobile Logo */}
              <div className="lg:hidden text-center mb-6">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold">
                  LMS
                </div>
              </div>

              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900">
                  Create Account
                </h2>

                <p className="text-slate-500 mt-2">
                  Start your learning journey today
                </p>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Name + Role */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="
                        w-full
                        px-4
                        py-3
                        rounded-xl
                        border
                        border-slate-300
                        focus:outline-none
                        focus:border-indigo-500
                        focus:ring-4
                        focus:ring-indigo-100
                      "
                      {...register("name", {
                        required: "Name is required",
                      })}
                    />

                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <select
                      className="
                        w-full
                        px-4
                        py-3
                        rounded-xl
                        border
                        border-slate-300
                        focus:outline-none
                        focus:border-indigo-500
                        focus:ring-4
                        focus:ring-indigo-100
                      "
                      {...register("role", {
                        required: "Role is required",
                      })}
                    >
                      <option value="">Select Role</option>
                      <option value="STUDENT">🎓 Student</option>
                      <option value="TEACHER">👨‍🏫 Teacher</option>
                    </select>

                    {errors.role && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.role.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="
                      w-full
                      px-4
                      py-3
                      rounded-xl
                      border
                      border-slate-300
                      focus:outline-none
                      focus:border-indigo-500
                      focus:ring-4
                      focus:ring-indigo-100
                    "
                    {...register("email", {
                      required: "Email is required",
                    })}
                  />

                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="
                        w-full
                        px-4
                        py-3
                        pr-12
                        rounded-xl
                        border
                        border-slate-300
                        focus:outline-none
                        focus:border-indigo-500
                        focus:ring-4
                        focus:ring-indigo-100
                      "
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Minimum 6 characters",
                        },
                      })}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        hover:text-indigo-600
                        transition
                      "
                    >
                      {showPassword ? (
                        <FaEyeSlash size={18} />
                      ) : (
                        <FaEye size={18} />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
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
                  Create Account
                </button>
              </form>

              {/* Footer */}
              <p className="text-center text-slate-500 text-sm mt-6">
                Already have an account?
                <Link to="/login" className="ml-1 text-indigo-600 font-semibold cursor-pointer hover:text-indigo-700">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;