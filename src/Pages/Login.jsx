

import { useState } from "react";
import { Link, useNavigate } from "react-router";

import {
  Crown,
  Calculator,
  UserRound,
  Eye,
  EyeOff,
} from "lucide-react";

import { auth, db } from "../firebase";

import {
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import { canAccessDashboard } from "../data/rolePermission";

import Loader from "../components/Loader";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(function (prev) {
      return {
        ...prev,
        [name]: value,
      };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setErrorMessage("");

    const errors = {};

    if (!formData.email.trim()) {
      errors.email = true;
    }

    if (!formData.password) {
      errors.password = true;
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    let authenticated = false;

    try {
      setIsLoading(true);

      // STEP 1: Authenticate user
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      const user = userCredential.user;
      authenticated = true;

      // STEP 2: Retrieve user profile
      const userRef = doc(db, "users", user.uid);
      const userSnapshot = await getDoc(userRef);

      if (!userSnapshot.exists()) {
        throw new Error(
          "Your account exists, but your ChamaVault profile was not found. Please contact your Chairperson."
        );
      }

      const userData = userSnapshot.data();

      // STEP 3: Validate membership and role
      if (
        !userData.chamaId ||
        !userData.category ||
        !userData.role
      ) {
        throw new Error(
          "Your account profile is incomplete. Please contact your Chairperson."
        );
      }

      if (!canAccessDashboard(userData)) {
        throw new Error(
          "Your membership is inactive or your assigned role is invalid. Please contact your Chairperson."
        );
      }

      // STEP 4: Navigate to the correct dashboard
      navigate(
        `/dashboard/${userData.category}/overview`,
        { replace: true }
      );

    } catch (error) {
      console.error("Login error:", error);

      // Sign out if authentication succeeded but profile validation failed
      if (authenticated) {
        try {
          await signOut(auth);
        } catch (signOutError) {
          console.error("Sign out error:", signOutError);
        }
      }

      if (error.code === "auth/invalid-credential") {
        setErrorMessage("Incorrect email or password.");
      } else if (error.code === "permission-denied") {
        setErrorMessage(
          "You do not have permission to access your profile."
        );
      } else if (error.code === "auth/too-many-requests") {
        setErrorMessage(
          "Too many login attempts. Please try again later."
        );
      } else {
        setErrorMessage(
          error.message || "Something went wrong. Please try again."
        );
      }

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="min-h-screen bg-[#063D30] flex items-center justify-center py-10 px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl space-y-6">

        {/* Welcome */}
        <div className="bg-white/95 rounded-3xl p-6 shadow-xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center">
            Welcome Back! 👋
          </h2>

          <p className="text-emerald-600 mt-2 text-center">
            Sign in to your ChamaVault account
          </p>
        </div>

        {/* Available Roles */}
        <div className="grid grid-cols-3 gap-3">

          <div className="rounded-xl p-3 bg-white/80 flex flex-col items-center gap-2">
            <Crown size={27} className="text-[#C99E24]" />

            <span className="font-bold text-gray-800 text-xs">
              Chairperson
            </span>
          </div>

          <div className="rounded-xl p-3 bg-white/80 flex flex-col items-center gap-2">
            <Calculator size={27} className="text-[#C99E24]" />

            <span className="font-bold text-gray-800 text-xs">
              Treasurer
            </span>
          </div>

          <div className="rounded-xl p-3 bg-white/80 flex flex-col items-center gap-2">
            <UserRound size={27} className="text-[#C99E24]" />

            <span className="font-bold text-gray-800 text-xs">
              Member
            </span>
          </div>

        </div>

        <p className="text-center text-xs text-green-100">
          Your assigned role will be detected automatically.
        </p>

        {/* Error Message */}
        {errorMessage && (
          <p className="text-red-200 text-sm text-center bg-red-900/30 p-3 rounded-lg">
            {errorMessage}
          </p>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`w-full px-4 py-3 rounded-xl bg-white/80 text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-teal-400 border ${
                formErrors.email
                  ? "border-red-500"
                  : "border-amber-500"
              }`}
            />

            {formErrors.email && (
              <p className="text-red-200 text-xs mt-1">
                Email is required.
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">
              Password
            </label>

            <div className="flex items-center w-full px-4 rounded-xl bg-white/80 border border-white/20 focus-within:border-teal-400">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-xl bg-white/80 text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-teal-400 border ${
                formErrors.password
                  ? "border-red-500"
                  : "border-amber-500"
              }`}
              />

              <button
                type="button"
                onClick={function () {
                  setShowPassword(!showPassword);
                }}
                className="text-gray-600 hover:text-[#063D30]"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

            {formErrors.password && (
              <p className="text-red-200 text-xs mt-1">
                Password is required.
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-[#E7BD50] hover:bg-[#D5AA3D] text-[#063D30] font-bold shadow-lg transition cursor-pointer disabled:opacity-60"
          >
            {isLoading ? "Logging in..." : "Log In"}
          </button>

        </form>

        <p className="text-center text-xs text-white pt-2">
          New to ChamaVault?
        </p>

        <div className="text-center">
          <Link
            to="/signup"
            className="text-green-200 font-bold hover:underline"
          >
            Create an account
          </Link>
        </div>

        {isLoading && <Loader />}

      </div>
    </section>
  );
}

export default Login;
