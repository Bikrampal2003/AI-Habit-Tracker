import { useEffect, useState } from "react";
import api from "../../api/axios";
import {
  Users,
  ListChecks,
  CheckCircle2,
  Activity,
  PieChart as PieChartIcon,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const res = await api.get("/admin/analytics");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) {
    return (
      <div className="card p-6">
        Loading Analytics...
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* HERO */}

      <div className="card p-8 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 via-purple-500/10 to-cyan-500/10" />

        <div className="relative z-10">
          <h1 className="text-4xl font-bold">
            Analytics Center
          </h1>

          <p className="text-muted mt-2">
            Monitor platform growth, habits and user activity.
          </p>
        </div>
      </div>

      {/* KPI CARDS */}

      <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-5">

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-muted text-sm">
                Users
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.totalUsers}
              </div>
            </div>

            <Users
              size={32}
              className="text-blue-500"
            />
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-muted text-sm">
                Habits
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.totalHabits}
              </div>
            </div>

            <ListChecks
              size={32}
              className="text-brand-500"
            />
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-muted text-sm">
                Completions
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.totalCompletions}
              </div>
            </div>

            <CheckCircle2
              size={32}
              className="text-emerald-500"
            />
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-muted text-sm">
                Active
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.activeHabits}
              </div>
            </div>

            <Activity
              size={32}
              className="text-orange-500"
            />
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-muted text-sm">
                Archived
              </div>

              <div className="text-3xl font-bold mt-2">
                {data.archivedHabits}
              </div>
            </div>

            <PieChartIcon
              size={32}
              className="text-purple-500"
            />
          </div>
        </div>

      </div>

      {/* CHARTS */}

      <div className="grid xl:grid-cols-2 gap-6">

        <div className="card p-5">
          <h2 className="text-xl font-semibold mb-5">
            User Growth
          </h2>

          <div style={{ height: 350 }}>
            <ResponsiveContainer>
              <LineChart data={data.usersByMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#6366f1"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-xl font-semibold mb-5">
            Habit Growth
          </h2>

          <div style={{ height: 350 }}>
            <ResponsiveContainer>
              <BarChart data={data.habitsByMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />

                <Bar
                  dataKey="total"
                  fill="#8b5cf6"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* BOTTOM SECTION */}

      <div className="grid xl:grid-cols-2 gap-6">

        <div className="card p-5">
          <h2 className="text-xl font-semibold mb-4">
            Top Categories
          </h2>

          <div className="space-y-3">
            {data.categories?.map((cat, index) => (
              <div
                key={index}
                className="glass rounded-xl p-4 flex justify-between"
              >
                <span>{cat.category}</span>

                <span className="font-semibold">
                  {cat.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-xl font-semibold mb-4">
            Platform Health
          </h2>

          <div className="space-y-4">

            <div className="glass rounded-xl p-4 flex justify-between">
              <span>Status</span>

              <span className="text-emerald-500">
                Online
              </span>
            </div>

            <div className="glass rounded-xl p-4 flex justify-between">
              <span>Total Users</span>

              <span>{data.totalUsers}</span>
            </div>

            <div className="glass rounded-xl p-4 flex justify-between">
              <span>Total Habits</span>

              <span>{data.totalHabits}</span>
            </div>

            <div className="glass rounded-xl p-4 flex justify-between">
              <span>Total Completions</span>

              <span>{data.totalCompletions}</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}