import axios from "axios";

export const createTeacherProfile = async (
  formData
) => {
  return axios.post(
    "http://localhost:8080/teacher/profile",
    formData,
    {
      withCredentials: true,
    }
  );
};