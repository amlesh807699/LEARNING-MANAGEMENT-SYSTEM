import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import axios from "axios";
import { AuthContext } from "../middleware/AuthProvider";

const Navbar = () => {
  const { user, setUser, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const logout = async () => {
    try {
      await axios.post(
        "http://localhost:8080/auth/logout",
        {},
        { withCredentials: true }
      );

      setUser(null);
      closeMenu();
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return null;

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-9 h-9 bg-indigo-600 text-white flex items-center justify-center rounded-lg">
              L
            </div>
            LearnHub
          </Link>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden md:flex items-center gap-6">

            {!user && (
              <>
                <Link to="/" className="hover:text-indigo-600">Home</Link>
                <Link to="/student/all-courses" className="hover:text-indigo-600">Courses</Link>
                <Link to="/login" className="hover:text-indigo-600">Login</Link>
                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
                  Register
                </Link>
              </>
            )}

            {user?.role === "STUDENT" && (
              <>
                <Link to="/student/dashboard" className="hover:text-indigo-600">Dashboard</Link>
                <Link to="/student/all-courses" className="hover:text-indigo-600">Courses</Link>
                <Link to="/student/mycourse" className="hover:text-indigo-600">My Learning</Link>
                <Link to="/student/profile" className="hover:text-indigo-600">Profile</Link>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-lg">
                  Logout
                </button>
              </>
            )}

            {user?.role === "TEACHER" && (
              <>
                <Link to="/teacher/dashboard" className="hover:text-indigo-600">Dashboard</Link>
                <Link to="/teacher/all-course" className="hover:text-indigo-600">My Courses</Link>
                <Link to="/teacher/add-course" className="hover:text-indigo-600">Add Course</Link>
                <Link to="/teacher/profile" className="hover:text-indigo-600">Profile</Link>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-lg">
                  Logout
                </button>
              </>
            )}

          </div>

          {/* ================= MOBILE BUTTON ================= */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(true)}
          >
            <HiMenu />
          </button>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="fixed inset-0 z-[999]">

          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeMenu}
          />

          {/* SIDE PANEL */}
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-xl p-5 flex flex-col gap-5">

            {/* HEADER */}
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="font-bold text-lg">Menu</h2>
              <button onClick={closeMenu} className="text-3xl">
                <HiX />
              </button>
            </div>

            {/* USER INFO */}
            {user && (
              <p className="text-sm text-slate-500">
                Hello, <span className="font-semibold">{user.name}</span>
              </p>
            )}

            {/* LINKS */}
            <div className="flex flex-col gap-4">

              <Link onClick={closeMenu} to="/">Home</Link>
              <Link onClick={closeMenu} to="/student/all-courses">Courses</Link>

              {!user && (
                <>
                  <Link onClick={closeMenu} to="/login">Login</Link>
                  <Link onClick={closeMenu} to="/register">Register</Link>
                </>
              )}

              {user?.role === "STUDENT" && (
                <>
                  <Link onClick={closeMenu} to="/student/dashboard">Dashboard</Link>
                  <Link onClick={closeMenu} to="/student/mycourse">My Learning</Link>
                  <Link onClick={closeMenu} to="/student/profile">Profile</Link>
                  <button onClick={logout} className="bg-red-500 text-white p-2 rounded">
                    Logout
                  </button>
                </>
              )}

              {user?.role === "TEACHER" && (
                <>
                  <Link onClick={closeMenu} to="/teacher/dashboard">Dashboard</Link>
                  <Link onClick={closeMenu} to="/teacher/all-course">My Courses</Link>
                  <Link onClick={closeMenu} to="/teacher/add-course">Add Course</Link>
                  <Link onClick={closeMenu} to="/teacher/profile">Profile</Link>
                  <button onClick={logout} className="bg-red-500 text-white p-2 rounded">
                    Logout
                  </button>
                </>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;