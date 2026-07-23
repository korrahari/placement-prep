import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 bg-slate-900 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
}