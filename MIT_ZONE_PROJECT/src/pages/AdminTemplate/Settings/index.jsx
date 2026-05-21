import React from "react";

const INFO = [
  {
    section: "Application",
    rows: [
      { label: "App name", value: "MIT Zone E-Commerce Platform" },
      { label: "Version", value: "1.0.0" },
      { label: "Environment", value: "Development" },
    ],
  },
  {
    section: "Backend",
    rows: [
      { label: "API base URL", value: "http://localhost:8081/api" },
      { label: "Auth method", value: "JWT (HS256)" },
      { label: "Token storage", value: "localStorage" },
      { label: "Session", value: "Stateless" },
    ],
  },
  {
    section: "Database",
    rows: [
      { label: "Type", value: "MySQL 8" },
      { label: "Schema", value: "mit_zone" },
      { label: "DDL auto", value: "update (dev only)" },
    ],
  },
  {
    section: "Frontend",
    rows: [
      { label: "Framework", value: "React 18 + Vite" },
      { label: "State management", value: "Redux Toolkit" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Dev server", value: "http://localhost:5173" },
    ],
  },
];

export default function AdminSettings() {
  return (
    <div className="p-6 md:p-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#111827]">Settings</h1>
        <p className="text-sm text-[#9ca3af] mt-0.5">System information and configuration overview</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {INFO.map(({ section, rows }) => (
          <div key={section} className="rounded-2xl border border-[#e5e7eb] bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-[#e5e7eb] bg-[#f9fafb]">
              <h2 className="text-xs font-bold text-[#6b7280] uppercase tracking-wide">{section}</h2>
            </div>
            <div className="divide-y divide-[#f3f4f6]">
              {rows.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between px-5 py-3">
                  <span className="text-sm text-[#6b7280]">{label}</span>
                  <span className="text-sm font-medium text-[#111827] font-mono">{value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
        <i className="fa-solid fa-triangle-exclamation mr-2" />
        This is a development build. Before deploying to production, set strong secrets for{" "}
        <span className="font-mono font-semibold">JWT_SECRET</span>,{" "}
        <span className="font-mono font-semibold">DB_USERNAME</span>, and{" "}
        <span className="font-mono font-semibold">DB_PASSWORD</span>, and switch{" "}
        <span className="font-mono font-semibold">DDL_AUTO</span> to <span className="font-mono font-semibold">validate</span>.
      </div>
    </div>
  );
}
