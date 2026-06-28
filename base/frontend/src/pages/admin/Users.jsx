import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="card p-6">
        <h2 className="text-xl font-semibold">Loading users...</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold">Users Management</h1>
        <p className="text-muted">
          Manage all registered users
        </p>
      </div>

      <div className="card p-4">
        <input
          type="text"
          placeholder="Search users..."
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="card p-5 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold">
                {user.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <div className="font-semibold">
                  {user.name}
                </div>

                <div className="text-sm text-muted">
                  {user.email}
                </div>

                <div className="text-xs text-muted mt-1">
                  Habits: {user.habit_count} |
                  Completions: {user.completion_count}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user.role === "admin"
                    ? "bg-purple-500/20 text-purple-500"
                    : "bg-blue-500/20 text-blue-500"
                }`}
              >
                {user.role}
              </span>

              <button
                className="btn-primary"
                onClick={() =>
                  navigate(`/admin/users/${user.id}`)
                }
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}