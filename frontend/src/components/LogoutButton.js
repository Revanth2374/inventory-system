"use client";

export default function LogoutButton() {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <button
      onClick={handleLogout}
      className="mt-10 text-white/80 hover:text-white"
    >
      Logout
    </button>
  );
}
