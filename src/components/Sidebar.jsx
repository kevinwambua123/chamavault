

import { Link, useParams, useLocation, useNavigate } from "react-router";
import { getPermissions } from "../data/rolePermission";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

import {
  LayoutDashboard,
  Users,
  Wallet,
  ArrowLeftRight,
  FileText,
  Settings,
  LogOut,
  HandCoins,
  PiggyBank,
  ShieldCheck,
} from "lucide-react";

// Names and icons for every permission
const permissionDetails = {
  overview: {
    name: "Overview",
    icon: LayoutDashboard,
  },
  members: {
    name: "Members",
    icon: Users,
  },
  contributions: {
    name: "Contributions",
    icon: HandCoins,
  },
  "savings-goals": {
    name: "Savings Goals",
    icon: PiggyBank,
  },
  loans: {
    name: "Loans",
    icon: Wallet,
  },
  "burial-fund": {
    name: "Burial Fund",
    icon: Wallet,
  },
  claims: {
    name: "Claims",
    icon: FileText,
  },
  "claims-payments": {
    name: "Claims Payments",
    icon: HandCoins,
  },
  "welfare-fund": {
    name: "Welfare Fund",
    icon: Wallet,
  },
  "assistance-requests": {
    name: "Assistance Requests",
    icon: FileText,
  },
  "assistance-payments": {
    name: "Assistance Payments",
    icon: HandCoins,
  },
  "emergency-fund": {
    name: "Emergency Fund",
    icon: Wallet,
  },
  "emergency-requests": {
    name: "Emergency Requests",
    icon: FileText,
  },
  "rotation-schedule": {
    name: "Rotation Schedule",
    icon: FileText,
  },
  payouts: {
    name: "Payouts",
    icon: HandCoins,
  },
  payments: {
    name: "Payments",
    icon: Wallet,
  },
  "loan-repayments": {
    name: "Loan Repayments",
    icon: HandCoins,
  },
  "loan-applications": {
    name: "Loan Applications",
    icon: FileText,
  },
  "active-loans": {
    name: "Active Loans",
    icon: Wallet,
  },
  "loan-approvals": {
    name: "Loan Approvals",
    icon: ShieldCheck,
  },
  "loan-disbursements": {
    name: "Loan Disbursements",
    icon: Wallet,
  },
  repayments: {
    name: "Repayments",
    icon: HandCoins,
  },
  "loan-records": {
    name: "Loan Records",
    icon: FileText,
  },
  "my-contributions": {
    name: "My Contributions",
    icon: HandCoins,
  },
  "my-savings": {
    name: "My Savings",
    icon: PiggyBank,
  },
  "my-loans": {
    name: "My Loans",
    icon: Wallet,
  },
  "my-claims": {
    name: "My Claims",
    icon: FileText,
  },
  "my-assistance-requests": {
    name: "My Assistance Requests",
    icon: FileText,
  },
  "my-emergency-requests": {
    name: "My Emergency Requests",
    icon: FileText,
  },
  "my-payout-position": {
    name: "My Payout Position",
    icon: FileText,
  },
  "my-payouts": {
    name: "My Payouts",
    icon: Wallet,
  },
  "my-repayments": {
    name: "My Repayments",
    icon: HandCoins,
  },
  transactions: {
    name: "Transactions",
    icon: ArrowLeftRight,
  },
  reports: {
    name: "Reports",
    icon: FileText,
  },
  settings: {
    name: "Settings",
    icon: Settings,
  },
};

// Connect permission names to their page URLs
const permissionPaths = {
  "my-savings": "savings",
  "my-loans": "loans",
};

function Sidebar({ role, category: categoryProp }) {
  const params = useParams();
  const category = categoryProp || params.category;

  const location = useLocation();
  const navigate = useNavigate();

  // Get permissions based on category AND role
  const permissions = getPermissions(category, role);

  // Build the navigation using only permitted permissions
  const visibleLinks = permissions
    .filter((permission) => permissionDetails[permission])
    .map((permission) => {
      const details = permissionDetails[permission];

      const pagePath = permissionPaths[permission] || permission;

      return {
        permission,
        name: details.name,
        icon: details.icon,
        path: `/dashboard/${category}/${pagePath}`,
        end: permission === "overview",
      };
    });

  // Active link styling
  function getLinkClass(path, end = false) {
    const isActive = end
      ? location.pathname === path
      : location.pathname === path ||
        location.pathname.startsWith(`${path}/`);

    return `flex items-center gap-3 p-3 rounded-lg transition ${
      isActive
        ? "bg-green-600 text-white"
        : "text-gray-300 hover:bg-green-900"
    }`;
  }

  // Logout
  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Unable to log out. Please try again.");
    }
  }

  return (
    <aside className="w-64 min-h-screen bg-green-950 text-white p-5 flex flex-col shrink-0">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          Chama<span className="text-green-400">Vault</span>
        </h1>

        <p className="text-green-200 text-sm mt-1">
          Manage your chama
        </p>
      </div>

      {/* Main Menu */}
      <p className="text-green-300 text-xs font-semibold mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {visibleLinks.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.permission}
              to={link.path}
              className={getLinkClass(link.path, link.end)}
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </Link>
          );
        })}

        {visibleLinks.length === 0 && (
          <p className="text-green-200 text-sm">
            No available pages for this account.
          </p>
        )}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto">

        <div className="border-t border-green-800 pt-6 mb-6">
          <div className="flex items-center gap-2">
            <ShieldCheck size={19} className="text-green-400" />

            <p className="font-semibold text-sm">
              Chama Workspace
            </p>
          </div>

          <p className="text-green-200 text-xs mt-2">
            Your navigation is based on your chama category and role.
          </p>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-green-900 transition"
        >
          <LogOut size={20} />
          Log Out
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
