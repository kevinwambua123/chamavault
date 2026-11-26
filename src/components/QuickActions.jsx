
import { Link } from "react-router";
import {
  Plus,
  Users,
  Wallet,
  FileText,
  Zap,
  ArrowRight,
  HandCoins,
  PiggyBank,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

function QuickActions({ actions = [], category }) {
  function getIcon(icon) {
    const icons = {
      plus: Plus,
      users: Users,
      wallet: Wallet,
      file: FileText,
      contributions: HandCoins,
      savings: PiggyBank,
      calendar: CalendarDays,
      shield: ShieldCheck,
    };

    return icons[icon] || FileText;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

      {/* Header */}
      <div className="bg-green-950 text-white p-4 flex items-center gap-3">
        <Zap size={22} className="text-yellow-400" />

        <h2 className="font-bold text-lg">
          Quick Actions
        </h2>
      </div>

      {/* Actions */}
      <div className="p-4 space-y-3">

        {actions.length > 0 ? (
          actions.map(function (action, index) {
            const Icon = getIcon(action.icon);

            // Prevent duplicate slashes in navigation paths
            const actionPath = action.path?.replace(/^\/+/, "");

            return (
              <Link
                key={action.id || `${action.path}-${index}`}
                to={`/dashboard/${category}/${actionPath}`}
                className="flex items-center justify-between gap-3 p-3 border border-green-200 rounded-xl hover:bg-green-50 hover:border-green-500 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 text-green-800 p-2 rounded-full">
                    <Icon size={20} />
                  </div>

                  <span className="font-medium text-gray-800">
                    {action.name}
                  </span>
                </div>

                <ArrowRight size={18} className="text-green-800" />
              </Link>
            );
          })
        ) : (
          <p className="text-gray-500 text-sm text-center py-5">
            No quick actions available.
          </p>
        )}

      </div>
    </div>
  );
}

export default QuickActions;
