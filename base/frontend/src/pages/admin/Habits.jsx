import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import {
  Search,
  Trash2,
  ListChecks,
  Archive,
  Layers,
} from "lucide-react";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const res = await api.get("/admin/habits");
      setHabits(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteHabit = async (id) => {
    const ok = window.confirm(
      "Are you sure you want to delete this habit?"
    );

    if (!ok) return;

    try {
      await api.delete(`/admin/habits/${id}`);
      loadHabits();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredHabits = useMemo(() => {
    return habits.filter((habit) => {
      const q = search.toLowerCase();

      return (
        habit.name?.toLowerCase().includes(q) ||
        habit.category?.toLowerCase().includes(q) ||
        habit.user?.name?.toLowerCase().includes(q)
      );
    });
  }, [habits, search]);

  const activeHabits = habits.filter(
    (h) => !h.is_archived
  ).length;

  const archivedHabits = habits.filter(
    (h) => h.is_archived
  ).length;

  const totalCategories = new Set(
    habits.map((h) => h.category)
  ).size;

  if (loading) {
    return (
      <div className="card p-6">
        Loading habits...
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold">
          Habits Management
        </h1>

        <p className="text-muted mt-1">
          Manage all habits across the platform
        </p>
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 text-muted text-sm">
            <ListChecks size={16} />
            Total Habits
          </div>

          <div className="text-3xl font-bold mt-2">
            {habits.length}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 text-muted text-sm">
            <ListChecks size={16} />
            Active Habits
          </div>

          <div className="text-3xl font-bold mt-2 text-emerald-500">
            {activeHabits}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 text-muted text-sm">
            <Archive size={16} />
            Archived
          </div>

          <div className="text-3xl font-bold mt-2 text-orange-500">
            {archivedHabits}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 text-muted text-sm">
            <Layers size={16} />
            Categories
          </div>

          <div className="text-3xl font-bold mt-2 text-brand-500">
            {totalCategories}
          </div>
        </div>
      </div>

      {/* Search */}

      <div className="card p-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-muted"
          />

          <input
            type="text"
            placeholder="Search habit, category or user..."
            className="input pl-10"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {/* Premium Table */}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b divider">
                <th className="text-left px-6 py-4 text-sm font-semibold">
                  Habit
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold">
                  User
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold">
                  Category
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold">
                  Status
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredHabits.map((habit) => (
                <tr
                  key={habit.id}
                  className="border-b divider hover:bg-[var(--surface-hover)] transition"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                        style={{
                          background: `${habit.color}25`,
                          color: habit.color,
                        }}
                      >
                        {habit.icon}
                      </div>

                      <div>
                        <div className="font-medium">
                          {habit.name}
                        </div>

                        <div className="text-xs text-muted">
                          {habit.description}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center text-sm font-semibold">
                        {habit.user?.name
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>

                      <span>
                        {habit.user?.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="chip">
                      {habit.category}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {habit.is_archived ? (
                      <span className="px-3 py-1 rounded-full text-xs bg-orange-500/15 text-orange-500">
                        Archived
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/15 text-emerald-500">
                        Active
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() =>
                        deleteHabit(habit.id)
                      }
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/15 text-red-500 hover:bg-red-500/25 transition"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredHabits.length === 0 && (
            <div className="p-10 text-center text-muted">
              No habits found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}