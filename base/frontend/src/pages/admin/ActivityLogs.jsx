import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Search, Activity } from "lucide-react";

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const res = await api.get("/admin/activity-logs");
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter((log) => {
    const q = search.toLowerCase();

    return (
      log.habit?.name?.toLowerCase().includes(q) ||
      log.habit?.user?.name?.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="card p-6">
        Loading activity logs...
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">

      <div>
        <h1 className="text-3xl font-semibold">
          Activity Logs
        </h1>

        <p className="text-muted">
          Monitor user habit completions
        </p>
      </div>

      <div className="card p-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-muted"
          />

          <input
            type="text"
            placeholder="Search user or habit..."
            className="input pl-10"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">

          <table className="w-full">
            <thead>
              <tr className="border-b divider">
                <th className="text-left px-6 py-4">
                  User
                </th>

                <th className="text-left px-6 py-4">
                  Habit
                </th>

                <th className="text-left px-6 py-4">
                  Date
                </th>

                <th className="text-left px-6 py-4">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b divider hover:bg-[var(--surface-hover)] transition"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-semibold">
                        {log.habit?.user?.name
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <div className="font-medium">
                          {log.habit?.user?.name}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {log.habit?.name}
                  </td>

                  <td className="px-6 py-4">
                    {log.completed_date}
                  </td>

                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 text-xs">
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="p-10 text-center text-muted">
              No activity logs found
            </div>
          )}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2">
          <Activity
            size={18}
            className="text-brand-500"
          />

          <span className="font-medium">
            Total Activity Records:
          </span>

          <span>
            {logs.length}
          </span>
        </div>
      </div>

    </div>
  );
}