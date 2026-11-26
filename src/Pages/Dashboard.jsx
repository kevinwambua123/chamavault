
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";
import { dashboardData } from "../data/dashboardData";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import SummaryCards from "../components/DashboardCards";
import SavingChart from "../components/SavingChart";
import QuickActions from "../components/QuickActions";
import FooterBanner from "../components/FooterBanner";

function Dashboard() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const data = dashboardData[category];

  useEffect(function () {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async function (user) {
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        setLoading(true);
        setError("");

        // Get the logged-in user's Firestore profile
        const userRef = doc(db, "users", user.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
          throw new Error("Your user profile could not be found.");
        }

        const profile = userSnapshot.data();

        // Check membership status
        if (profile.membershipStatus !== "active") {
          throw new Error("Your chama membership is not active.");
        }

        // Check whether the user's category exists
        if (!dashboardData[profile.category]) {
          throw new Error("Your chama category is not valid.");
        }

        // Make sure the URL category matches the user's actual category
        if (profile.category !== category) {
          navigate(
            `/dashboard/${profile.category}/overview`,
            { replace: true }
          );
          return;
        }

        // Check the user's role
        const validRoles = ["Chairperson", "Treasurer", "Member"];

        if (!validRoles.includes(profile.role)) {
          throw new Error("Your assigned role is not valid.");
        }

        if (isMounted) {
          setUserData(profile);
        }

      } catch (err) {
        console.error("Dashboard error:", err);

        if (isMounted) {
          setError(err.message || "Unable to load your dashboard.");
        }

      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return function () {
      isMounted = false;
      unsubscribe();
    };
  }, [category, navigate]);

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-5">
        <div className="bg-white p-8 rounded-xl shadow-sm text-center max-w-md">
          <h2 className="text-xl font-bold text-red-600">
            Dashboard Access Error
          </h2>

          <p className="text-gray-600 mt-3">
            {error}
          </p>

          <button
            onClick={function () {
              navigate("/login", { replace: true });
            }}
            className="mt-6 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  // Check dashboard category
  if (!data || !userData) {
    return (
      <div className="p-10">
        <h1 className="text-xl font-bold text-red-600">
          Dashboard not found
        </h1>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        category={category}
        role={userData.role}
      />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <DashboardHeader
          title={data.title}
          role={userData.role}
          fullName={userData.fullName}
        />

        {/* Summary Cards */}
        <SummaryCards cards={data.cards} />

        {/* Chart and Quick Actions */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <div className="xl:col-span-2">
            <SavingChart
              data={data.chartData}
              title={data.chartTitle}
              label={data.chartLabel}
            />
          </div>

          <div>
            <QuickActions
              actions={data.quickActions}
              category={category}
            />
          </div>

        </div>

        {/* Footer */}
        <FooterBanner />

      </main>
    </div>
  );
}

export default Dashboard;
