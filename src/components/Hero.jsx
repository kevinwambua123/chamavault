import {
  Users,
  Banknote,
  ShieldCheck,
  Coins,
  ChartNoAxesColumnIncreasing,
  UserRound,
  FileText,
  Phone,
  Check,
  X,
  ArrowRight,
} from "lucide-react";

function Hero() {
  return (
    <main className="w-full bg-[#F7F7F3]">
      <section className="relative overflow-hidden bg-white">
        {/* Background decorations */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none
          bg-[radial-gradient(#A8BFA7_1px,transparent_1px)]
          bg-[size:25px_25px]"
        ></div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* HERO TEXT */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#063D30] leading-tight mb-4">
                Why ChamaVault is Best Chama App in Kenya
              </h1>

              <p className="text-gray-700 text-base leading-relaxed mb-5">
                Create Your Chama Free — manage contributions, track payments,
                and keep your group finances transparent and secure.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-[#E7BD50] rounded-xl p-4 flex items-center gap-3">
                  <Users size={35} className="text-[#063D30] shrink-0" />

                  <div>
                    <h3 className="text-[#063D30] font-extrabold text-lg">
                      24+ Chamas
                    </h3>
                    <p className="text-[#063D30] text-xs font-medium">
                      Active Chamas Created
                    </p>
                  </div>
                </div>

                <div className="bg-[#063D30] rounded-xl p-4 flex items-center gap-3">
                  <Banknote size={35} className="text-[#E7BD50] shrink-0" />

                  <div>
                    <h3 className="text-white font-extrabold text-lg">
                      Ksh 1M+ Tracked
                    </h3>
                    <p className="text-gray-200 text-xs">
                      Total Contributions Tracked
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 bg-[#E7BD50] text-[#063D30] px-4 py-3 rounded-lg font-bold hover:bg-[#D6AA46] transition text-sm">
                  Create Your Chama Free
                  <ArrowRight size={17} />
                </button>

                <button className="flex items-center justify-center border-2 border-[#063D30] text-[#063D30] px-4 py-3 rounded-lg font-bold hover:bg-[#063D30] hover:text-white transition text-sm">
                  See How It Works
                </button>
              </div>
            </div>

            <div className="relative flex justify-center items-center">
              <div className="absolute inset-5 bg-[#E7BD50]/20 rounded-3xl rotate-2"></div>

              <div className="relative w-full max-w-[500px] bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="bg-[#063D30] text-white px-6 py-4 flex items-center gap-3 border-b-4 border-[#E7BD50]">
                  <div className="bg-[#E7BD50] text-[#063D30] w-10 h-10 rounded-lg flex items-center justify-center font-extrabold text-lg">
                    12
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">My Chama</h3>
                    <p className="text-gray-200 text-sm">Wazazi Group</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-5">
                    <p className="text-gray-600 font-semibold text-sm">
                      Monthly Contribution
                    </p>

                    <h2 className="text-2xl font-extrabold text-[#063D30]">
                      Ksh 5,000
                    </h2>
                  </div>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full w-[80%] bg-[#D6AA46] rounded-full"></div>
                    </div>

                    <span className="text-[#B18B2F] font-bold text-sm">
                      80%
                    </span>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="bg-[#F8EBC0] rounded-full p-1">
                        <Check size={15} className="text-[#063D30]" />
                      </div>

                      <p className="text-gray-700 text-sm font-semibold">
                        September Paid · 10/12 members
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-[#F8EBC0] rounded-full p-1">
                        <Check size={15} className="text-[#063D30]" />
                      </div>

                      <p className="text-gray-700 text-sm font-semibold">
                        Payout Next: 30th Sept
                      </p>

                      <span className="ml-auto bg-[#E7BD50] text-[#063D30] text-xs px-2 py-1 rounded font-bold whitespace-nowrap">
                        Secure & Transparent
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F5F0] py-10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-2xl md:text-3xl text-center font-extrabold text-[#063D30] mb-8">
            Reasons ChamaVault is Trusted by Chamas Across Kenya
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            <div className="bg-white p-5 rounded-xl shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5DF91] rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={25} className="text-[#063D30]" />
              </div>

              <h3 className="font-bold text-[#063D30] mb-2">
                Real-time Tracking
              </h3>

              <p className="text-gray-600 text-sm leading-5">
                Monitor contributions and balances instantly, no more manual
                records.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5DF91] rounded-full flex items-center justify-center mb-4">
                <Coins size={25} className="text-[#063D30]" />
              </div>

              <h3 className="font-bold text-[#063D30] mb-2">
                Secure Contributions
              </h3>

              <p className="text-gray-600 text-sm leading-5">
                Safe payment tracking with history and receipts for every
                transaction.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5DF91] rounded-full flex items-center justify-center mb-4">
                <ChartNoAxesColumnIncreasing
                  size={25}
                  className="text-[#063D30]"
                />
              </div>

              <h3 className="font-bold text-[#063D30] mb-2">
                Automated Payouts
              </h3>

              <p className="text-gray-600 text-sm leading-5">
                Schedule and automate payouts so everyone gets their turn on
                time.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5DF91] rounded-full flex items-center justify-center mb-4">
                <UserRound size={25} className="text-[#063D30]" />
              </div>

              <h3 className="font-bold text-[#063D30] mb-2">
                Admin Management
              </h3>

              <p className="text-gray-600 text-sm leading-5">
                Add members, assign roles, and manage permissions easily.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5DF91] rounded-full flex items-center justify-center mb-4">
                <FileText size={25} className="text-[#063D30]" />
              </div>

              <h3 className="font-bold text-[#063D30] mb-2">
                Transparency Reports
              </h3>

              <p className="text-gray-600 text-sm leading-5">
                Export clear reports for accountability and trust within your
                chama.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-md hover:-translate-y-1 transition">
              <div className="w-12 h-12 bg-[#F5DF91] rounded-full flex items-center justify-center mb-4">
                <Phone size={25} className="text-[#063D30]" />
              </div>

              <h3 className="font-bold text-[#063D30] mb-2">
                Mobile & Offline
              </h3>

              <p className="text-gray-600 text-sm leading-5">
                Access your chama anytime, works on mobile and offline-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F5F0] px-6">
        <div className="max-w-[1400px] mx-auto bg-[#063D30] rounded-2xl text-center px-6 py-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            Ready to digitize your Chama?
          </h2>

          <p className="text-[#FFE6A0] mb-5">
            Join thousands of Kenyan chamas managing funds transparently and
            easily.
          </p>

          <button className="inline-flex items-center gap-2 bg-[#E7BD50] text-[#063D30] font-bold px-7 py-3 rounded-lg hover:bg-[#F2CF70] transition">
            Get Started Free — No Credit Card Required
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <section className="bg-[#F4F5F0] px-6 pb-10">
        <div className="max-w-[1400px] mx-auto bg-white rounded-2xl shadow-md px-5 md:px-10 py-7">
          <h2 className="text-xl md:text-2xl text-center font-extrabold text-[#063D30] mb-6">
            ChamaVault vs Notebook vs WhatsApp
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm text-center">
              <thead>
                <tr className="bg-gray-100 text-gray-600">
                  <th className="text-left p-4 rounded-tl-lg">Features</th>

                  <th className="bg-[#F8EBC0] text-[#063D30] p-4">
                    ChamaVault
                  </th>

                  <th className="p-4">Notebook</th>

                  <th className="p-4 rounded-tr-lg">WhatsApp</th>
                </tr>
              </thead>

              <tbody className="text-gray-700">
                <tr className="border-b">
                  <td className="text-left p-4 font-semibold">
                    Real-time Tracking
                  </td>

                  <td className="bg-[#FFF9E8]">
                    <Check className="mx-auto text-green-600" />
                  </td>

                  <td>
                    <X className="mx-auto text-gray-400" />
                  </td>
                  <td>
                    <X className="mx-auto text-gray-400" />
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="text-left p-4 font-semibold">
                    Secure & Transparent Records
                  </td>

                  <td className="bg-[#FFF9E8]">
                    <Check className="mx-auto text-green-600" />
                  </td>

                  <td>
                    <X className="mx-auto text-gray-400" />
                  </td>
                  <td>
                    <X className="mx-auto text-gray-400" />
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="text-left p-4 font-semibold">
                    Automated Reminders & Payouts
                  </td>

                  <td className="bg-[#FFF9E8]">
                    <Check className="mx-auto text-green-600" />
                  </td>

                  <td>
                    <X className="mx-auto text-gray-400" />
                  </td>
                  <td>
                    <X className="mx-auto text-gray-400" />
                  </td>
                </tr>

                <tr>
                  <td className="text-left p-4 font-semibold">
                    Easy to Get Started
                  </td>

                  <td className="bg-[#FFF9E8]">
                    <Check className="mx-auto text-green-600" />
                  </td>

                  <td>
                    <Check className="mx-auto text-green-600" />
                  </td>
                  <td>
                    <Check className="mx-auto text-green-600" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Hero;
