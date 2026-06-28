import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar.jsx";

export default function AdminLayout() {
  return (
    <div className="min-h-screen">
      <AdminSidebar />

      <main className="md:ml-64 px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}