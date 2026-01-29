import { useState } from "react";
import UsersList from "./UsersList";
import EditUserButton from "./EditUserButton";

const SeeAll = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleDeleteSuccess = (deletedId) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== deletedId));
  };
  const handleEditSuccess = (updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
    );
  };

  const getAllUsers = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Log in first");

      const res = await fetch(
        "https://theway4business.27lashabab.com/api/users/getall",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Data fetching failed");

      let usersArray =
        data.data || data.users || (Array.isArray(data) ? data : []);
      setUsers(usersArray);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        User control panel
      </h1>

      <div className="flex justify-center mb-10">
        <button
          onClick={getAllUsers}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 rounded-full shadow-md transition-all disabled:bg-gray-400"
        >
          {loading ? "Loading..." : "View all users"}
        </button>
      </div>

      {errorMsg && (
        <p className="text-red-500 bg-red-50 p-3 rounded text-center mb-6">
          {errorMsg}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl text-gray-900">{user.name}</h3>
                <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-md font-semibold uppercase">
                  {user.role}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-6">{user.email}</p>
            </div>

            <div className="flex gap-3 border-t pt-4">
              <EditUserButton
                userId={user.id}
                initialName={user.name}
                initialEmail={user.email}
                onEditSuccess={handleEditSuccess}
              />

              <UsersList
                userId={user.id}
                userName={user.name}
                onDeleteSuccess={handleDeleteSuccess}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeeAll;
