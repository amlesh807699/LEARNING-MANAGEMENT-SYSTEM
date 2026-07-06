import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaBook,
  FaBriefcase,
  FaUsers,
  FaGraduationCap,
} from "react-icons/fa";

const Profile = () => {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/teacher/profile",
        {
          withCredentials: true,
        }
      );

      setTeacher(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-5">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Banner */}
        <div className="h-44 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500"></div>

        {/* Profile */}
        <div className="px-8 pb-10">

          <div className="-mt-16 flex flex-col md:flex-row items-center md:items-end gap-6">

            <img
              src={
                teacher.profilepic ||
                "https://i.pravatar.cc/200"
              }
              alt="Profile"
              className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg"
            />

            <div className="text-center md:text-left">

              <h1 className="text-3xl font-bold">
                {teacher.name}
              </h1>

              <p className="text-indigo-600 mt-2 font-semibold">
                Teacher
              </p>

            </div>

          </div>

          {/* Details */}

          <div className="grid md:grid-cols-2 gap-8 mt-10">

            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-indigo-600" />
                <span>{teacher.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-indigo-600" />
                <span>{teacher.education}</span>
              </div>

              <div className="flex items-center gap-3">
                <FaBriefcase className="text-indigo-600" />
                <span>{teacher.experience} Years Experience</span>
              </div>

            </div>

            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <FaBook className="text-indigo-600" />
                <span>Total Courses : {teacher.totalCourses}</span>
              </div>

              <div className="flex items-center gap-3">
                <FaUsers className="text-indigo-600" />
                <span>
                  Students Taught : {teacher.completedstudent}
                </span>
              </div>

            </div>

          </div>

          {/* Description */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-4">
              About Me
            </h2>

            <p className="text-slate-600 leading-8">
              {teacher.description}
            </p>

          </div>

          {/* Button */}

          <div className="mt-10">

            <button
              className="
              px-8
              py-3
              rounded-xl
              bg-gradient-to-r
              from-indigo-600
              via-violet-600
              to-cyan-500
              text-white
              font-semibold
              hover:scale-105
              transition
              "
            >
              Edit Profile
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;