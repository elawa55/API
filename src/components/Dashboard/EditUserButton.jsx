import { useState, useEffect } from "react";

export default function EditUserButton({
  userId,
  initialName,
  initialEmail,
  initialRole,
  onEditSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState(initialName || "");
  const [email, setEmail] = useState(initialEmail || "");

  useEffect(() => {
    if (isEditing) {
      setName(initialName || "");
      setEmail(initialEmail || "");
    }
  }, [initialName, initialEmail, isEditing]);

  const handleEdit = async () => {
    const token = localStorage.getItem("token");
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    const roleToSend = initialRole ? initialRole.toLowerCase() : "user";

    const payload = {
      name: name,
      email: email,
      role: roleToSend,
    };

    console.log("Data going to the server:", payload);

    try {
      const res = await fetch(
        `https://theway4business.27lashabab.com/api/users/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      const data = await res.json();

      if (res.ok) {
        setSuccessMsg("The data has been modified and saved.");

        if (onEditSuccess) {
          onEditSuccess({
            id: userId,
            name: name,
            email: email,
            role: initialRole, 
          });
        }

        setTimeout(() => {
          setIsEditing(false);
          setSuccessMsg("");
        }, 1500);
      } else {

        console.error("Server error details:", data);

        let msg = "Failed to edit";
        if (data.errors && data.errors.role) {
          msg = `Role error: ${data.errors.role[0]}`;
        } else if (data.message) {
          msg = data.message;
        }

        throw new Error(msg);
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {!isEditing ? (
        <button
          onClick={() => setIsEditing(true)}
          className="bg-yellow-500 text-white px-4 py-1.5 rounded-lg hover:bg-yellow-600 text-sm font-medium"
        >
        amendment
        </button>
      ) : (
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mt-2">
          {errorMsg && (
            <div className="bg-red-100 text-red-700 text-[11px] p-2 rounded mb-2 border border-red-300">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="bg-green-100 text-green-700 text-[11px] p-2 rounded mb-2 border border-green-300">
              {successMsg}
            </div>
          )}

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-2 py-1 text-sm rounded mb-2 text-black focus:border-indigo-500 outline-none"
            placeholder="The new name"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border px-2 py-1 text-sm rounded mb-2 text-black focus:border-indigo-500 outline-none"
            placeholder="The new email"
          />

          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              disabled={loading}
              className="bg-indigo-600 text-white px-3 py-1 rounded text-xs disabled:bg-gray-400"
            >
              {loading ? "In progress..." : "Save edit"}
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setErrorMsg("");
              }}
              className="bg-gray-400 text-white px-3 py-1 rounded text-xs"
            >
             cancellation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
