export const isAdmin = () =>
  typeof window !== "undefined" &&
  localStorage.getItem("role") === "admin";