import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const res = await api.get(`/admin/users/${id}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async () => {
    const ok = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!ok) return;

    try {
      await api.delete(`/admin/users/${id}`);

      alert("User deleted successfully");

      navigate("/admin/users");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  if (!data) {
    return (
      <div className="card p-6">
        <h2 className="text-xl font-semibold">
          Loading user...
        </h2>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center text-2xl font-bold">
              {data.user.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="text-3xl font-semibold">
                {data.user.name}
              </h1>

              <p className="text-muted">
                {data.user.email}
              </p>

              <div className="mt-2">
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-500 text-xs">
                  {data.user.role}
                </span>
              </div>
            </div>
          </div>

          {data.user.role !== "admin" && (
            <button
              onClick={deleteUser}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              Delete User
            </button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="text-muted text-sm">
            Total Habits
          </div>

          <div className="text-3xl font-bold mt-2">
            {data.habits.length}
          </div>
        </div>

        <div className="card p-5">
          <div className="text-muted text-sm">
            Total Completions
          </div>

          <div className="text-3xl font-bold mt-2">
            {data.completionCount}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-4">
          User Habits
        </h2>

        <div className="space-y-3">
          {data.habits.map((habit) => (
            <div
              key={habit.id}
              className="glass rounded-xl p-4"
            >
              <div className="font-medium">
                {habit.name}
              </div>

              <div className="text-sm text-muted">
                {habit.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}