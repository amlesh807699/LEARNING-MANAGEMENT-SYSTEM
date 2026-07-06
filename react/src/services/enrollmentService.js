import axios from "axios";

export const getEnrollments = async (
  courseId
) => {
  const res = await axios.get(
    `http://localhost:8080/teacher/course/${courseId}/enrollments`,
    {
      withCredentials: true,
    }
  );

  return res.data;
};