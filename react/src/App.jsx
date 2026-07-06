import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";

import Register from "./page/Register";
import Login from "./page/Login";
import VerifyPage from "./page/VerifyPage";
import Home from "./page/Home";
import NotFound from "./page/NotFound";

import RoleRoute from "./middleware/RoleRoute";

// Teacher
import Dashboard from "./page/Teacher/Dashboard";
import AddProfile from "./page/Teacher/AddProfile";
import Profile from "./page/Teacher/Profile";
import AddCourse from "./page/Teacher/AddCourse";
import AllCourse from "./page/Teacher/AllCourse";
import CourseLessons from "./page/Teacher/CourseLessons";
import AddLesson from "./page/Teacher/AddLesson";
import Enrollmnet from "./page/Teacher/Enrollmnet";

// Student
import StudentProfile from "./page/Student/StudentProfile";
import MyProfile from "./page/Student/MyProfile";
import Dashboards from "./page/Student/Dashboards";
import AllCourses from "./page/Student/AllCourses";
import CoursePage from "./page/Student/CoursePage";
import SearchCourses from "./page/Student/SearchCourses";
import MyCourses from "./page/Student/MyCoureses";
import LessonsPage from "./page/Student/LessonPage";
import LessonDetails from "./page/Student/LessonDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* ================= PUBLIC ================= */}

        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<VerifyPage />} />

        {/* ================= TEACHER ================= */}

        <Route
          path="/teacher/add-profile"
          element={
            <RoleRoute role="TEACHER">
              <AddProfile />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/profile"
          element={
            <RoleRoute role="TEACHER">
              <Profile />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/dashboard"
          element={
            <RoleRoute role="TEACHER">
              <Dashboard />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/add-course"
          element={
            <RoleRoute role="TEACHER">
              <AddCourse />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/all-course"
          element={
            <RoleRoute role="TEACHER">
              <AllCourse />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/all-course/:courseid/lessons"
          element={
            <RoleRoute role="TEACHER">
              <CourseLessons />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/all-course/:courseid/lessons/add"
          element={
            <RoleRoute role="TEACHER">
              <AddLesson />
            </RoleRoute>
          }
        />


<Route
  path="/teacher/all-course/:courseid/enrollment"
  element={
    <RoleRoute role="TEACHER">
      <Enrollmnet />
    </RoleRoute>
  }
/>
        

        {/* ================= STUDENT ================= */}

        <Route
          path="/student/add-profile"
          element={
            <RoleRoute role="STUDENT">
              <StudentProfile />
            </RoleRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <RoleRoute role="STUDENT">
              <MyProfile />
            </RoleRoute>
          }
        />

        <Route
          path="/student/dashboard"
          element={
            <RoleRoute role="STUDENT">
              <Dashboards />
            </RoleRoute>
          }
        />

        <Route
          path="/student/all-courses"
          element={
            <RoleRoute role="STUDENT">
              <AllCourses />
            </RoleRoute>
          }
        />

        <Route
          path="/student/all-courses/:id"
          element={
            <RoleRoute role="STUDENT">
              <CoursePage />
            </RoleRoute>
          }
        />

        <Route
          path="/student/course/search"
          element={
            <RoleRoute role="STUDENT">
              <SearchCourses />
            </RoleRoute>
          }
        />

        <Route
          path="/student/mycourse"
          element={
            <RoleRoute role="STUDENT">
              <MyCourses />
            </RoleRoute>
          }
        />

        <Route
          path="/student/course/:courseId/lessons"
          element={
            <RoleRoute role="STUDENT">
              <LessonsPage />
            </RoleRoute>
          }
        />

        <Route
          path="/student/lesson/:lessonId"
          element={
            <RoleRoute role="STUDENT">
              <LessonDetails />
            </RoleRoute>
          }
        />

        {/* ================= 404 ================= */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;