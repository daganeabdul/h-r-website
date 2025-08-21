import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 p-4 bg-gray-100">
        <Outlet /> {/* This will render nested routes */}
      </main>
    </div>
  );
}
