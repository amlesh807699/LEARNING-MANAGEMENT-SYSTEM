export const getTeacherProfile = async () => {
  const res = await fetch(
    "http://localhost:8080/teacher/profile",
    {
      credentials: "include",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch profile");
  }

  return res.json();
};