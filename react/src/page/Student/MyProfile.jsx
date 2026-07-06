import { useEffect, useState } from "react";
import axios from "axios";
import { FaUserGraduate, FaBookOpen, FaCheckCircle } from "react-icons/fa";
import { MdEmail, MdSchool, MdInterests } from "react-icons/md";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:8080/student/profile", {
          withCredentials: true,
        });

        setProfile(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <div className="text-2xl font-semibold animate-pulse text-indigo-600">
          Loading Profile...
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-red-600">{error}</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500"></div>

          <div className="px-8 pb-8">
            <div className="-mt-16 flex flex-col md:flex-row md:items-end gap-6">
              <img
                src={
                  profile.pic ||
                  "https://ui-avatars.com/api/?background=6366f1&color=fff&name=" +
                    encodeURIComponent(profile.name || profile.username)
                }
                alt={profile.name}
                loading="lazy"
                className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover bg-white"
              />

              <div className="flex-1">
                <h1 className="text-4xl font-bold text-slate-900">
                  {profile.name}
                </h1>

                <p className="text-slate-500 mt-2">@{profile.username}</p>

                <div className="flex items-center gap-2 mt-4 text-slate-600">
                  <MdEmail className="text-indigo-600" />
                  {profile.email}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <FaBookOpen className="mx-auto text-4xl text-indigo-600 mb-3" />
            <h2 className="text-3xl font-bold">
              {profile.totalEnrolledCourses}
            </h2>
            <p className="text-slate-500 mt-2">Enrolled Courses</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <FaCheckCircle className="mx-auto text-4xl text-green-600 mb-3" />
            <h2 className="text-3xl font-bold">
              {profile.completedCourses}
            </h2>
            <p className="text-slate-500 mt-2">Completed</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <FaUserGraduate className="mx-auto text-4xl text-violet-600 mb-3" />
            <h2 className="text-xl font-bold">
              {profile.education || "Not Added"}
            </h2>
            <p className="text-slate-500 mt-2">Education</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <MdInterests className="mx-auto text-4xl text-cyan-600 mb-3" />
            <h2 className="text-xl font-bold">
              {profile.interests || "Not Added"}
            </h2>
            <p className="text-slate-500 mt-2">Interests</p>
          </div>
        </div>

        {/* Details */}
        <div className="grid lg:grid-cols-2 gap-8 mt-10">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">
              Personal Information
            </h2>

            <div className="space-y-6">
              <div>
                <label className="text-slate-500 text-sm">Full Name</label>
                <p className="text-lg font-semibold">{profile.name}</p>
              </div>

              <div>
                <label className="text-slate-500 text-sm">Username</label>
                <p className="text-lg font-semibold">
                  {profile.username}
                </p>
              </div>

              <div>
                <label className="text-slate-500 text-sm">Email</label>
                <p className="text-lg font-semibold">{profile.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">
              Academic Information
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <MdSchool className="text-3xl text-indigo-600" />
                <div>
                  <p className="text-slate-500">Education</p>
                  <p className="font-semibold text-lg">
                    {profile.education || "Not Added"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <MdInterests className="text-3xl text-cyan-600" />
                <div>
                  <p className="text-slate-500">Interests</p>
                  <p className="font-semibold text-lg">
                    {profile.interests || "Not Added"}
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white font-semibold hover:opacity-90 transition"
                  onClick={() => alert("Edit Profile Coming Soon")}
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}