import axios from "axios";
import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../middleware/AuthProvider";
import AuthBanner from "../Components/AuthBanner";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { loadUser } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const API = "http://localhost:8080";
    setLoading(true);

    try {
      console.log("LOGIN START");

      // 1. LOGIN
      await axios.post(
        `${API}/auth/login`,
        data,
        { withCredentials: true }
      );

      console.log("LOGIN SUCCESS");

      // 2. cookie sync delay (IMPORTANT)
      await new Promise((res) => setTimeout(res, 200));

      // 3. safe user fetch
      let user = null;
      try {
        user = await loadUser();
      } catch (err) {
        console.log("loadUser failed:", err);
      }

      console.log("USER:", user);

      // 4. navigation (single point)
      if (user?.role === "TEACHER") {
        navigate(
          user.profileCompleted
            ? "/teacher/dashboard"
            : "/teacher/add-profile"
        );
        return;
      }

      if (user?.role === "STUDENT") {
        navigate(
          user.profileCompleted
            ? "/student/dashboard"
            : "/student/add-profile"
        );
        return;
      }

      navigate("/");

    } catch (error) {
      console.error("LOGIN ERROR:", error);
      alert(error?.response?.data || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

      {/* background blur circles (old UI feel) */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl w-full">
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">

          {/* LEFT BANNER */}
          <AuthBanner />

          {/* RIGHT FORM */}
          <div className="flex-1 flex">
            <div className="w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 flex flex-col justify-center">

              {/* TITLE */}
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900">
                  Welcome Back
                </h2>
                <p className="text-slate-500 mt-2">
                  Login to continue your learning journey
                </p>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                {/* EMAIL */}
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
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

                {/* PASSWORD */}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>

                  {errors.password && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* FORGOT */}
                <div className="text-right">
                  <span className="text-sm text-indigo-600 font-medium cursor-pointer">
                    Forgot Password?
                  </span>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 hover:scale-[1.02] transition-all disabled:opacity-60"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>

              </form>

              {/* REGISTER */}
              <p className="text-center text-slate-500 text-sm mt-6">
                Don't have an account?
                <Link to="/register" className="ml-1 text-indigo-600 font-semibold">
                  Register
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;