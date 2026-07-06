import axios from "axios";

export const createLesson = async (
  courseid,
  formData
) => {
  return axios.post(
    `http://localhost:8080/teacher/course/${courseid}/lesson`,
    formData,
    {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};