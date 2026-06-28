import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Admin() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/admin/dashboard")
      .then((res) => setData(res.data))
      .catch(console.error);
  }, []);

  if (!data) return <div className="p-6">Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4">
          <h3>Total Users</h3>
          <p className="text-3xl font-bold">{data.totalUsers}</p>
        </div>

        <div className="card p-4">
          <h3>Total Habits</h3>
          <p className="text-3xl font-bold">{data.totalHabits}</p>
        </div>

        <div className="card p-4">
          <h3>Total Completions</h3>
          <p className="text-3xl font-bold">{data.totalCompletions}</p>
        </div>
      </div>

      <div className="card p-4">
        <h2 className="text-xl font-semibold mb-4">Users</h2>

        <table className="w-full">
          <thead>
            <tr>
              <th align="left">ID</th>
              <th align="left">Name</th>
              <th align="left">Email</th>
              <th align="left">Role</th>
            </tr>
          </thead>

          <tbody>
            {data.users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}