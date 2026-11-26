

import { UserRound, ChevronDown, Bell } from "lucide-react";

function DashboardHeader({ title, role, fullName }) {
  return (
    <header className="flex flex-wrap justify-between items-center gap-4 border-b border-gray-200 pb-5 mb-6">

      {/* Dashboard Title */}
      <div>
        <h1 className="text-3xl font-bold text-green-950">
          {title} Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back, {fullName || "User"}! Here is your chama overview.
        </p>
      </div>

      {/* User Information */}
      <div className="flex items-center gap-4">

        <div className="flex items-center gap-2 bg-green-100 px-4 py-3 rounded-full">
          <UserRound size={20} className="text-green-900" />

          <div>
            <p className="font-semibold text-green-950 text-sm">
              {fullName || "User"}
            </p>

            <p className="text-xs text-green-800">
              {role || "Member"}
            </p>
          </div>

          <ChevronDown size={16} />
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 text-green-950"
        >
          <Bell size={23} />

          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            3
          </span>
        </button>

      </div>
    </header>
  );
}

export default DashboardHeader;
