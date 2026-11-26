import { useState } from "react";
import { Link, useNavigate } from "react-router";
import logo from "../assets/images/logo.svg";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth, db } from "../firebase";

import {
  doc,
  collection,
  writeBatch,
  serverTimestamp,
} from "firebase/firestore";

import Loader from "../components/Loader";

import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

const validCategories = [
  "savings",
  "burial",
  "welfare",
  "emergency",
  "merry-go-round",
  "loans",
];

function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    chamaName: "",
    category: "",
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormErrors((prev) => ({
      ...prev,
      [name]: false,
    }));

    setErrorMessage("");
  }

  function validateForm() {
    const errors = {};

    if (!formData.chamaName.trim()) {
      errors.chamaName = true;
    }

    if (!validCategories.includes(formData.category)) {
      errors.category = true;
    }

    if (!formData.fullName.trim()) {
      errors.fullName = true;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = true;
    }

    const phoneDigits = formData.phoneNumber.replace(/\D/g, "");

    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      errors.phoneNumber = true;
    }

    if (formData.password.length < 6) {
      errors.password = true;
    }

    if (
      !formData.confirmPassword ||
      formData.password !== formData.confirmPassword
    ) {
      errors.confirmPassword = true;
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  }

  async function handleSignup(e) {
    e.preventDefault();

    if (isLoading) return;

    setErrorMessage("");

    if (!validateForm()) {
      setErrorMessage(
        "Please complete all fields correctly and check your passwords.",
      );
      return;
    }

    setIsLoading(true);

    let createdUser = null;

    try {
      const { chamaName, category, fullName, email, phoneNumber, password } =
        formData;

      // 1. Create the Chairperson's Firebase Authentication account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      createdUser = userCredential.user;

      const uid = createdUser.uid;

      // 2. Generate a new chama document reference
      const chamaRef = doc(collection(db, "chamas"));

      // 3. Create the Chairperson's user document
      const userRef = doc(db, "users", uid);

      // 4. Create the Chairperson's membership document
      const memberRef = doc(db, "chamas", chamaRef.id, "members", uid);

      // 5. Save all three documents together
      const batch = writeBatch(db);

      // CHAMA DETAILS
      batch.set(chamaRef, {
        chamaName: chamaName.trim(),
        category: category,
        chairpersonId: uid,
        createdBy: uid,
        status: "active",
        createdAt: serverTimestamp(),
      });

      // USER DETAILS
      batch.set(userRef, {
        uid: uid,
        fullName: fullName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        chamaId: chamaRef.id,
        category: category,
        role: "Chairperson",
        membershipStatus: "active",
        createdAt: serverTimestamp(),
      });

      // CHAMA MEMBERSHIP DETAILS
      batch.set(memberRef, {
        uid: uid,
        fullName: fullName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        role: "Chairperson",
        category: category,
        membershipStatus: "active",
        createdAt: serverTimestamp(),
      });

      await batch.commit();

      // 6. Redirect after successful registration
      navigate("/login", {
        replace: true,
        state: {
          message: "Chama created successfully. Please log in.",
        },
      });
    } catch (error) {
      console.error("Signup error:", error);
      console.error("Error code:", error.code);

      if (createdUser) {
        setErrorMessage(
          "Your authentication account was created, but saving your chama details failed. Please do not register again with the same email. The incomplete account needs to be checked.",
        );
      } else if (error.code === "auth/email-already-in-use") {
        setErrorMessage("This email address is already registered.");
      } else if (error.code === "auth/weak-password") {
        setErrorMessage("Please use a stronger password.");
      } else if (error.code === "auth/invalid-email") {
        setErrorMessage("Please enter a valid email address.");
      } else if (error.code === "auth/network-request-failed") {
        setErrorMessage(
          "Network error. Please check your internet connection.",
        );
      } else {
        setErrorMessage(
          error.message || "Something went wrong. Please try again.",
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="container mx-auto mt-8 px-4 flex justify-center bg-[#063D30] mb-8 rounded-t-lg rounded-b-lg">
      <div className="w-full max-w-[480px] bg-[#1B594B] border border-white/20 rounded-3xl p-5 sm:p-7 shadow-xl my-5">
        {/* HEADER */}
        <div className="bg-[#F3F6F5] rounded-2xl text-center py-6 px-3 mb-5">
          <div className="flex justify-center items-center gap-2 mb-3">
            <img className="w-10 h-10" src={logo} alt="ChamaVault logo" />

            <h1 className="text-2xl font-extrabold text-[#063D30]">
              ChamaVault
            </h1>
          </div>

          <h2 className="text-2xl font-extrabold text-gray-900">
            Create Your Chama
          </h2>

          <p className="text-[#009B68] text-sm mt-2">
            Register as a Chairperson and get started.
          </p>
        </div>

        {/* CHAIRPERSON NOTICE */}
        <div className="flex items-center gap-3 bg-[#D2DEDA] rounded-xl p-3 mb-5">
          <ShieldCheck size={27} className="text-[#063D30]" />

          <div>
            <p className="text-sm font-bold text-[#063D30]">
              Chairperson Registration
            </p>

            <p className="text-xs text-gray-600">
              You will automatically become the Chairperson of this chama.
            </p>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {errorMessage && (
          <p role="alert" className="text-red-200 text-sm text-center mb-4">
            {errorMessage}
          </p>
        )}

        {/* FORM */}
        <form className="space-y-4" onSubmit={handleSignup}>
          {/* CHAMA NAME */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Chama Name
            </label>

            <input
              type="text"
              name="chamaName"
              value={formData.chamaName}
              placeholder="Enter your chama name"
              onChange={handleChange}
              className={`w-full bg-[#D2DEDA] rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-[#E7BD50] ${
                formErrors.chamaName ? "border border-red-500" : ""
              }`}
            />
          </div>

          {/* CHAMA CATEGORY */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Chama Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full bg-[#D2DEDA] rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#E7BD50] ${
                formErrors.category ? "border border-red-500" : ""
              }`}
            >
              <option value="" disabled>
                Select chama category
              </option>

              <option value="savings">Savings Chama</option>
              <option value="burial">Burial Chama</option>
              <option value="welfare">Welfare Chama</option>
              <option value="emergency">Emergency Chama</option>
              <option value="merry-go-round">Merry-Go-Round</option>
              <option value="loans">Loans Chama</option>
            </select>
          </div>

          {/* FULL NAME */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Chairperson's Full Name
            </label>

            <div className="flex items-center bg-[#D2DEDA] rounded-xl px-3">
              <User size={18} className="text-gray-600" />

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                placeholder="Enter your full name"
                onChange={handleChange}
                autoComplete="name"
                className={`w-full bg-transparent p-3 text-sm  ${
                  formErrors.fullName ? "border border-red-500" : ""
                }  text-gray-800`}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Email Address
            </label>

            <div className="flex items-center bg-[#D2DEDA] rounded-xl px-3">
              <Mail size={18} className="text-gray-600" />

              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="you@example.com"
                onChange={handleChange}
                autoComplete="email"
                className={`w-full bg-transparent p-3 text-sm  ${
                  formErrors.email ? "border border-red-500" : ""
                }  text-gray-800`}
              />
            </div>
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Phone Number
            </label>

            <div className="flex items-center bg-[#D2DEDA] rounded-xl px-3">
              <Phone size={18} className="text-gray-600" />

              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                placeholder="+254 712 345 678"
                onChange={handleChange}
                autoComplete="tel"className={`w-full bg-transparent p-3 text-sm  ${
                  formErrors.phoneNumber ? "border border-red-500" : ""
                }  text-gray-800`}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Create Password
            </label>

            <div className="flex items-center bg-[#D2DEDA] rounded-xl px-3">
              <Lock size={18} className="text-gray-600" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                placeholder="Create a password"
                onChange={handleChange}
                minLength={6}
                autoComplete="new-password"className={`w-full bg-transparent p-3 text-sm  ${
                  formErrors.password ? "border border-red-500" : ""
                }  text-gray-800`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={18} className="text-gray-600" />
                ) : (
                  <Eye size={18} className="text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block text-white text-xs font-bold mb-1.5">
              Confirm Password
            </label>

            <div className="flex items-center bg-[#D2DEDA] rounded-xl px-3">
              <Lock size={18} className="text-gray-600" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                placeholder="Confirm your password"
                onChange={handleChange}
                autoComplete="new-password"
                className={`w-full bg-transparent p-3 text-sm  ${
                  formErrors.confirmPassword ? "border border-red-500" : ""
                }  text-gray-800`}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} className="text-gray-600" />
                ) : (
                  <Eye size={18} className="text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* SIGNUP BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#E7C83E] text-[#063D30] rounded-xl py-3.5 font-extrabold hover:bg-[#F0D65B] transition shadow-md cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? "Creating Chama..." : "Create Chama"}
          </button>
        </form>

        {/* LOGIN LINK */}
        <div className="text-center mt-6">
          <p className="text-white text-xs mb-4">Already have an account?</p>

          <Link
            to="/login"
            className="text-[#9FF3C8] font-bold text-sm hover:text-[#E7BD50] transition"
          >
            Login to your account
          </Link>
        </div>

        {isLoading && <Loader />}
      </div>
    </section>
  );
}

export default SignUp;
