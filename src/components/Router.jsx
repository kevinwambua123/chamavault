import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useParams,
} from "react-router";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

import { canAccessDashboard, canAccessPage } from "../data/rolePermission";
// Public pages
import About from "../Pages/About";
import Home from "../Pages/Home";
import Layout from "../Pages/Layout";
import HowItWorks from "../Pages/HowWorks";
import Help from "../Pages/Help";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import Categories from "../Pages/Categories";

// Dashboard pages
import Savings from "../Pages/Savings";
import Members from "../Pages/Members";
import Settings from "../Pages/Settings";
import Loans from "../Pages/Loans";
import Reports from "../Pages/Reports";
import Contributions from "../Pages/Contributions";
import Dashboard from "../Pages/Dashboard";

// Protects dashboard routes using the signed-in user's Firestore profile
function ProtectedRoute({ permission, children }) {
  const { category } = useParams();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(function () {
    const unsubscribe = onAuthStateChanged(auth, async function (user) {
      setLoading(true);

      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", user.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
          setProfile(null);
        } else {
          setProfile(userSnapshot.data());
        }
      } catch (error) {
        console.error("Could not verify user profile:", error);
        setProfile(null);
      }

      setLoading(false);
    });

    return function () {
      unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Checking your access...</p>
      </div>
    );
  }

  // User must be logged in and have a valid chama membership
  if (!profile || !canAccessDashboard(profile)) {
    return <Navigate to="/login" replace />;
  }

  // Users cannot access another chama's dashboard URL
  if (profile.category !== category) {
    return <Navigate to={`/dashboard/${profile.category}/overview`} replace />;
  }

  // Check whether this role can access this particular page
  if (!canAccessPage(profile, permission)) {
    return <Navigate to={`/dashboard/${profile.category}/overview`} replace />;
  }

  return children;
}

// Displays pages that have not been created yet
function ComingSoon({ title }) {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>

        <p className="mt-3 text-gray-500">
          This page is not available yet. It will be added soon.
        </p>
      </div>
    </div>
  );
}

// Wraps a page in permission checking
function PermissionPage({ permission, children }) {
  return <ProtectedRoute permission={permission}>{children}</ProtectedRoute>;
}

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC PAGES */}

        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />

        <Route
          path="/about"
          element={
            <Layout>
              <About />
            </Layout>
          }
        />

        <Route
          path="/howWorks"
          element={
            <Layout>
              <HowItWorks />
            </Layout>
          }
        />

        <Route
          path="/help"
          element={
            <Layout>
              <Help />
            </Layout>
          }
        />

        <Route
          path="/login"
          element={
            <Layout>
              <Login />
            </Layout>
          }
        />

        <Route
          path="/signup"
          element={
            <Layout>
              <Signup />
            </Layout>
          }
        />

        <Route
          path="/categories"
          element={
            <Layout>
              <Categories />
            </Layout>
          }
        />

        {/* DASHBOARD OVERVIEW */}

        <Route
          path="/dashboard/:category/overview"
          element={
            <PermissionPage permission="overview">
              <Dashboard />
            </PermissionPage>
          }
        />

        {/* GENERAL DASHBOARD PAGES */}

        <Route
          path="/dashboard/:category/members"
          element={
            <PermissionPage permission="members">
              <Members />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/contributions"
          element={
            <PermissionPage permission="contributions">
              <Contributions />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-contributions"
          element={
            <PermissionPage permission="my-contributions">
              <Contributions />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/savings"
          element={
            <PermissionPage permission="my-savings">
              <Savings />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/savings-goals"
          element={
            <PermissionPage permission="savings-goals">
              <ComingSoon title="Savings Goals" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/loans"
          element={
            <PermissionPage permission="loans">
              <Loans />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-loans"
          element={
            <PermissionPage permission="my-loans">
              <Loans />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/reports"
          element={
            <PermissionPage permission="reports">
              <Reports />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/transactions"
          element={
            <PermissionPage permission="transactions">
              <ComingSoon title="Transactions" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/settings"
          element={
            <PermissionPage permission="settings">
              <Settings />
            </PermissionPage>
          }
        />

        {/* BURIAL CHAMA PAGES */}

        <Route
          path="/dashboard/:category/burial-fund"
          element={
            <PermissionPage permission="burial-fund">
              <ComingSoon title="Burial Fund" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/claims"
          element={
            <PermissionPage permission="claims">
              <ComingSoon title="Claims" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/claims-payments"
          element={
            <PermissionPage permission="claims-payments">
              <ComingSoon title="Claims Payments" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-claims"
          element={
            <PermissionPage permission="my-claims">
              <ComingSoon title="My Claims" />
            </PermissionPage>
          }
        />

        {/* WELFARE CHAMA PAGES */}

        <Route
          path="/dashboard/:category/welfare-fund"
          element={
            <PermissionPage permission="welfare-fund">
              <ComingSoon title="Welfare Fund" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/assistance-requests"
          element={
            <PermissionPage permission="assistance-requests">
              <ComingSoon title="Assistance Requests" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/assistance-payments"
          element={
            <PermissionPage permission="assistance-payments">
              <ComingSoon title="Assistance Payments" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-assistance-requests"
          element={
            <PermissionPage permission="my-assistance-requests">
              <ComingSoon title="My Assistance Requests" />
            </PermissionPage>
          }
        />

        {/* EMERGENCY CHAMA PAGES */}

        <Route
          path="/dashboard/:category/emergency-fund"
          element={
            <PermissionPage permission="emergency-fund">
              <ComingSoon title="Emergency Fund" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/emergency-requests"
          element={
            <PermissionPage permission="emergency-requests">
              <ComingSoon title="Emergency Requests" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-emergency-requests"
          element={
            <PermissionPage permission="my-emergency-requests">
              <ComingSoon title="My Emergency Requests" />
            </PermissionPage>
          }
        />

        {/* MERRY-GO-ROUND CHAMA PAGES */}

        <Route
          path="/dashboard/:category/rotation-schedule"
          element={
            <PermissionPage permission="rotation-schedule">
              <ComingSoon title="Rotation Schedule" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/payouts"
          element={
            <PermissionPage permission="payouts">
              <ComingSoon title="Payouts" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-payout-position"
          element={
            <PermissionPage permission="my-payout-position">
              <ComingSoon title="My Payout Position" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-payouts"
          element={
            <PermissionPage permission="my-payouts">
              <ComingSoon title="My Payouts" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/payments"
          element={
            <PermissionPage permission="payments">
              <ComingSoon title="Payments" />
            </PermissionPage>
          }
        />

        {/* LOANS CHAMA PAGES */}

        <Route
          path="/dashboard/:category/loan-applications"
          element={
            <PermissionPage permission="loan-applications">
              <ComingSoon title="Loan Applications" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/active-loans"
          element={
            <PermissionPage permission="active-loans">
              <ComingSoon title="Active Loans" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/loan-approvals"
          element={
            <PermissionPage permission="loan-approvals">
              <ComingSoon title="Loan Approvals" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/loan-disbursements"
          element={
            <PermissionPage permission="loan-disbursements">
              <ComingSoon title="Loan Disbursements" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/repayments"
          element={
            <PermissionPage permission="repayments">
              <ComingSoon title="Repayments" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/loan-repayments"
          element={
            <PermissionPage permission="loan-repayments">
              <ComingSoon title="Loan Repayments" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/loan-records"
          element={
            <PermissionPage permission="loan-records">
              <ComingSoon title="Loan Records" />
            </PermissionPage>
          }
        />

        <Route
          path="/dashboard/:category/my-repayments"
          element={
            <PermissionPage permission="my-repayments">
              <ComingSoon title="My Repayments" />
            </PermissionPage>
          }
        />

        {/* UNKNOWN DASHBOARD URL */}

        <Route path="/dashboard" element={<Navigate to="/login" replace />} />

        {/* UNKNOWN PAGE */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
