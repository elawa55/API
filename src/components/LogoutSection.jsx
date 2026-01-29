export default function LogoutSection() {
  const handleLogout = async () => {
    try {
      await fetch(
        "https://theway4business.27lashabab.com/api/logout",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );
    } catch (err) {
      console.log("Logout error", err);
    } finally {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  };
  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
      Logout
    </button>
  );
}
