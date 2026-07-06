import axios from "axios";

export const createCourse = async (formData) => {
  return axios.post(
    "http://localhost:8080/teacher/course",
    formData,
    {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};