import axios from "axios";

export const getTeacherCourses = async () => {
  const res = await axios.get(
    "http://localhost:8080/teacher/courses",
    {
      withCredentials: true,
    }
  );

  return res.data;
};