import { useEffect, useState } from "react";
import api from "../../api/axios";
import {
  Users,
  ListChecks,
  CheckCircle2,
  Shield,
  Activity,
  UserPlus,
} from "lucide-react";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) {
    return (
      <div className="card p-6">
        <h2 className="text-xl font-semibold">
          Loading Dashboard...
        </h2>
      </div>
    );
  }

  const adminCount =
    data.users?.filter((u) => u.role === "admin").length || 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold">
          Admin Dashboard
        </h1>

        <p className="text-muted">
          Monitor users, habits and platform activity
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">
                Total Users
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.totalUsers}
              </div>
            </div>

            <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center">
              <Users className="text-blue-500" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">
                Total Habits
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.totalHabits}
              </div>
            </div>

            <div className="w-12 h-12 rounded-xl bg-brand-500/15 flex items-center justify-center">
              <ListChecks className="text-brand-500" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">
                Completions
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.totalCompletions}
              </div>
            </div>

            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <CheckCircle2 className="text-emerald-500" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted">
                Admin Accounts
              </div>

              <div className="text-3xl font-bold mt-2">
                {adminCount}
              </div>
            </div>

            <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center">
              <Shield className="text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* RECENT USERS */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              Recent Users
            </h2>

            <UserPlus className="text-brand-500" />
          </div>

          <div className="space-y-3">
            {data.users?.slice(0, 8).map((user) => (
              <div
                key={user.id}
                className="glass rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-semibold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <div className="font-medium">
                      {user.name}
                    </div>

                    <div className="text-sm text-muted">
                      {user.email}
                    </div>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === "admin"
                      ? "bg-purple-500/20 text-purple-500"
                      : "bg-blue-500/20 text-blue-500"
                  }`}
                >
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* PLATFORM STATUS */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Activity size={18} />
              <h2 className="font-semibold">
                Platform Status
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted">
                  System
                </span>

                <span className="text-emerald-500">
                  Online
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted">
                  Users
                </span>

                <span>
                  {data.totalUsers}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted">
                  Habits
                </span>

                <span>
                  {data.totalHabits}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted">
                  Completions
                </span>

                <span>
                  {data.totalCompletions}
                </span>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold mb-3">
              Quick Actions
            </h2>

            <div className="space-y-2">
              <div className="glass rounded-lg px-3 py-2">
                Manage Users
              </div>

              <div className="glass rounded-lg px-3 py-2">
                Manage Habits
              </div>

              <div className="glass rounded-lg px-3 py-2">
                View Analytics
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}