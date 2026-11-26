

import { useEffect, useState } from "react";

import {
  UserRound,
  Building2,
  CalendarDays,
  Save,
  LoaderCircle,
} from "lucide-react";

import { auth, db } from "../firebase";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

function Settings() {
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [chama, setChama] = useState({
    name: "",
    contribution: "",
    meetingDate: "15",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Load user and chama information
  useEffect(function () {
    async function loadSettings() {
      try {
        const user = auth.currentUser;

        if (!user) {
          setError("Please log in to access your settings.");
          setLoading(false);
          return;
        }

        // Get user document
        const userRef = doc(db, "users", user.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
          throw new Error("Your user profile could not be found.");
        }

        const userData = userSnapshot.data();

        if (!userData.chamaId) {
          throw new Error("Your chama information is missing.");
        }

        setProfile({
          name: userData.fullName || "",
          phone: userData.phoneNumber || "",
          email: userData.email || user.email || "",
        });

        // Get chama document
        const chamaRef = doc(db, "chamas", userData.chamaId);
        const chamaSnapshot = await getDoc(chamaRef);

        if (!chamaSnapshot.exists()) {
          throw new Error("Your chama record could not be found.");
        }

        const chamaData = chamaSnapshot.data();

        setChama({
          name: chamaData.chamaName || "",
          contribution:
            chamaData.monthlyContribution !== undefined
              ? String(chamaData.monthlyContribution)
              : "",
          meetingDate: String(chamaData.meetingDay || 15),
        });

        // Load notification preferences
        const preferences = userData.notificationPreferences || {};

        setNotifications({
          email: preferences.email !== false,
          sms: preferences.sms !== false,
        });

      } catch (err) {
        console.error("Settings loading error:", err);
        setError(err.message || "Could not load your settings.");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function handleProfileChange(e) {
    const { name, value } = e.target;

    setProfile(function (previous) {
      return {
        ...previous,
        [name]: value,
      };
    });

    setSaved(false);
  }

  function handleChamaChange(e) {
    const { name, value } = e.target;

    setChama(function (previous) {
      return {
        ...previous,
        [name]: value,
      };
    });

    setSaved(false);
  }

  function toggleNotification(type) {
    setNotifications(function (previous) {
      return {
        ...previous,
        [type]: !previous[type],
      };
    });

    setSaved(false);
  }

  // Save settings to Firestore
  async function handleSave(e) {
    e.preventDefault();

    const user = auth.currentUser;

    if (!user) {
      setError("Please log in again.");
      return;
    }

    if (!profile.name.trim() || !profile.phone.trim()) {
      setError("Please fill in your name and phone number.");
      return;
    }

    if (!chama.name.trim() || chama.contribution === "") {
      setError("Please complete the chama settings.");
      return;
    }

    const contributionAmount = Number(chama.contribution);
    const meetingDay = Number(chama.meetingDate);

    if (
      !Number.isFinite(contributionAmount) ||
      contributionAmount < 0
    ) {
      setError("Enter a valid contribution amount.");
      return;
    }

    if (
      !Number.isInteger(meetingDay) ||
      meetingDay < 1 ||
      meetingDay > 28
    ) {
      setError("Choose a valid meeting day.");
      return;
    }

    setSaving(true);
    setSaved(false);
    setError("");

    try {
      // Get the user's chama ID
      const userRef = doc(db, "users", user.uid);
      const userSnapshot = await getDoc(userRef);

      if (!userSnapshot.exists()) {
        throw new Error("Your user profile could not be found.");
      }

      const userData = userSnapshot.data();

      if (userData.role !== "Chairperson") {
        throw new Error("Only the Chairperson can update these settings.");
      }

      const chamaId = userData.chamaId;

      if (!chamaId) {
        throw new Error("Your chama ID is missing.");
      }

      const chamaRef = doc(db, "chamas", chamaId);

      // Update user information
      await updateDoc(userRef, {
        fullName: profile.name.trim(),
        phoneNumber: profile.phone.trim(),
        notificationPreferences: notifications,
      });

      // Update chama information
      await updateDoc(chamaRef, {
        chamaName: chama.name.trim(),
        monthlyContribution: contributionAmount,
        meetingDay: meetingDay,
      });

      setSaved(true);

    } catch (err) {
      console.error("Settings saving error:", err);

      setError(
        err.code === "permission-denied"
          ? "You do not have permission to update these records. Your Firestore Security Rules need to allow authorised Chairperson updates."
          : err.message || "Could not save your settings."
      );

    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-3">
        <LoaderCircle className="animate-spin" size={25} />
        <p className="text-gray-600">Loading settings...</p>
      </div>
    );
  }

  if (error && !profile.name) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <p className="text-red-600 text-center">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-100">

      {/* Header */}
      <header className="bg-white px-5 sm:px-8 py-6 border-b border-gray-200 shadow-sm">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your profile and chama preferences.
        </p>
      </header>

      {/* Main Content */}
      <main className="p-5 sm:p-8">

        <form onSubmit={handleSave}>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">

            {/* PROFILE SETTINGS */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                  Profile Settings
                </h2>

                <UserRound size={34} className="text-gray-800" />
              </div>

              {/* Profile initials */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-[#064B39] text-white flex items-center justify-center text-xl font-bold">
                  {profile.name
                    .split(" ")
                    .filter(Boolean)
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {profile.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Chairperson
                  </p>
                </div>
              </div>

              {/* Name */}
              <div className="mb-7">
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Phone */}
              <div className="mb-7">
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-base font-semibold text-gray-800 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile.email}
                  readOnly
                  className="w-full border border-gray-300 rounded-lg px-4 py-4 bg-gray-100 text-gray-500 cursor-not-allowed"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Your login email is read-only in these settings.
                </p>
              </div>

            </section>

            {/* CHAMA SETTINGS */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                  Chama Settings
                </h2>

                <Building2 size={34} className="text-gray-800" />
              </div>

              {/* Chama Name */}
              <div className="mb-5">
                <label className="block font-semibold text-gray-800 mb-2">
                  Chama Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={chama.name}
                  onChange={handleChamaChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Monthly Contribution */}
              <div className="mb-5">
                <label className="block font-semibold text-gray-800 mb-2">
                  Monthly Contribution (KSh)
                </label>

                <input
                  type="number"
                  name="contribution"
                  min="0"
                  value={chama.contribution}
                  onChange={handleChamaChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Meeting Date */}
              <div className="mb-9">
                <label className="block font-semibold text-gray-800 mb-2">
                  Meeting Date
                </label>

                <div className="relative">
                  <select
                    name="meetingDate"
                    value={chama.meetingDate}
                    onChange={handleChamaChange}
                    className="w-full appearance-none border border-gray-300 rounded-lg px-3 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  >
                    {Array.from({ length: 28 }, function (_, i) {
                      const day = i + 1;

                      return (
                        <option key={day} value={String(day)}>
                          {day}{day === 1 ? "st" : day === 2 ? "nd" : day === 3 ? "rd" : "th"} of every month
                        </option>
                      );
                    })}
                  </select>

                  <CalendarDays
                    size={21}
                    className="absolute right-4 top-3 pointer-events-none text-gray-700"
                  />
                </div>
              </div>

              {/* Notifications */}
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-5">
                  Notifications
                </h3>

                {/* Email */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-medium text-gray-800">
                    Email Notifications
                  </span>

                  <button
                    type="button"
                    role="switch"
                    aria-label="Email notifications"
                    aria-checked={notifications.email}
                    onClick={function () {
                      toggleNotification("email");
                    }}
                    className={`w-20 h-11 rounded-full p-1 transition-colors ${
                      notifications.email
                        ? "bg-[#4B9874]"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`block w-9 h-9 bg-white rounded-full shadow transition-transform ${
                        notifications.email
                          ? "translate-x-9"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* SMS */}
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">
                    SMS Notifications
                  </span>

                  <button
                    type="button"
                    role="switch"
                    aria-label="SMS notifications"
                    aria-checked={notifications.sms}
                    onClick={function () {
                      toggleNotification("sms");
                    }}
                    className={`w-20 h-11 rounded-full p-1 transition-colors ${
                      notifications.sms
                        ? "bg-[#4B9874]"
                        : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`block w-9 h-9 bg-white rounded-full shadow transition-transform ${
                        notifications.sms
                          ? "translate-x-9"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

            </section>

          </div>

          {/* Error message */}
          {error && (
            <p className="text-red-600 text-sm mt-5">
              {error}
            </p>
          )}

          {/* Save Changes */}
          <div className="flex justify-center lg:justify-end mt-8">
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto lg:w-[36%] bg-[#064B39] hover:bg-[#043A2C] disabled:opacity-60 text-white font-semibold text-lg rounded-xl py-4 px-8 flex items-center justify-center gap-3 transition-colors"
            >
              {saving ? (
                <>
                  <LoaderCircle className="animate-spin" size={23} />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={23} />
                  {saved ? "Changes Saved!" : "Save Changes"}
                </>
              )}
            </button>
          </div>

          {saved && (
            <p className="text-green-700 text-sm text-right mt-3">
              Your settings have been saved successfully.
            </p>
          )}

        </form>
      </main>
    </div>
  );
}

export default Settings;
