import {
  FilePlus,
  MessageCircle,
  Smartphone,
  ShieldCheck,
  Check,
  Plus,
  Lock,
} from "lucide-react";

function HowItWorks() {
  return (
    <section className="bg-[#F8F7F0] py-14 px-5 md:px-10">
      <div className="max-w-[1350px] mx-auto">
        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#063D30] mb-3">
            How It Works in 4 Steps
          </h1>

          <p className="text-gray-600 text-base md:text-lg">
            Simple, transparent, and secure—get your chama running in minutes.
          </p>
        </div>

        {/* FOUR STEPS */}
        <div className="relative">
          <div className="hidden md:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-[#E7BD50]"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* STEP 1 */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#063D30] border-4 border-[#E7BD50] flex items-center justify-center mb-4">
                <FilePlus size={35} className="text-[#E7BD50]" />
              </div>

              <h2 className="text-xl font-bold text-[#063D30] mb-3">
                1. Create Your Chama Free
              </h2>

              <p className="text-gray-600 text-sm leading-6">
                Set up your chama in minutes. Name it, set contribution amount,
                cycle, and rules—no fees to start.
              </p>
            </div>

            {/* STEP 2 */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#063D30] border-4 border-[#E7BD50] flex items-center justify-center mb-4">
                <MessageCircle size={35} className="text-[#E7BD50]" />
              </div>

              <h2 className="text-xl font-bold text-[#063D30] mb-3">
                2. Invite Members via WhatsApp
              </h2>

              <p className="text-gray-600 text-sm leading-6">
                Send invite links directly to your group on WhatsApp. Members
                join with one tap, securely.
              </p>
            </div>

            {/* STEP 3 */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#063D30] border-4 border-[#E7BD50] flex items-center justify-center mb-4">
                <Smartphone size={35} className="text-[#E7BD50]" />
              </div>

              <h2 className="text-xl font-bold text-[#063D30] mb-3">
                3. Contribute via M-Pesa
              </h2>

              <p className="text-gray-600 text-sm leading-6">
                Members pay their monthly contribution securely through M-Pesa.
                Instant, reliable, and tracked automatically.
              </p>
            </div>

            {/* STEP 4 */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#063D30] border-4 border-[#E7BD50] flex items-center justify-center mb-4">
                <ShieldCheck size={35} className="text-[#E7BD50]" />
              </div>

              <h2 className="text-xl font-bold text-[#063D30] mb-3">
                4. Track, Loan, Payout with Transparency
              </h2>

              <p className="text-gray-600 text-sm leading-6">
                Monitor balances, manage loans, and payout fairly. Every
                transaction is logged and visible to all members.
              </p>
            </div>
          </div>
        </div>

        {/* LOWER SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center  mx-auto mt-14">
          {/* MPESA PHONE */}
          <div className="flex justify-center">
            <div className="w-[230px] bg-[#172D25] rounded-[35px] p-2.5 shadow-2xl border-[3px] border-gray-500">
              <div className="bg-white rounded-[27px] overflow-hidden">
                <div className="bg-[#063D30] text-center py-4">
                  <h2 className="text-[#E7BD50] text-xl font-extrabold">
                    M-Pesa
                  </h2>
                </div>

                <div className="p-3">
                  <div className="bg-gray-100 rounded-lg p-3 mb-3">
                    <h3 className="text-[#063D30] font-bold text-sm mb-3">
                      STK Push | Payment Request
                    </h3>

                    <div className="space-y-2 text-[11px] text-gray-700">
                      <p>
                        <b>Pay to:</b> ChamaVault
                      </p>
                      <p>
                        <b>Amount:</b> KES 1,000
                      </p>
                      <p>
                        <b>Purpose:</b> Chama Contribution
                      </p>
                      <p>
                        <b>Reference:</b> CHV-2847-KTU
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#E7BD50] bg-[#FFF9E8] rounded-lg p-2 mb-3">
                    <p className="text-[10px] text-gray-600 text-center">
                      You will receive an M-Pesa prompt on your phone to
                      complete payment.
                    </p>
                  </div>

                  <button className="w-full bg-[#E7BD50] text-[#063D30] rounded-md py-2 text-xs font-extrabold hover:bg-[#D6AA46] transition">
                    Confirm Payment
                  </button>

                  <div className="flex items-center justify-center gap-1 mt-3">
                    <Lock size={10} className="text-green-700" />

                    <p className="text-[9px] text-gray-500 font-semibold">
                      Secured by M-Pesa · Instant confirmation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* WHY IT WORKS */}
          <div className="space-y-5">
            <div className="bg-[#063D30] rounded-xl p-6 md:p-8 shadow-lg border border-[#D6AA46]">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#E7BD50] mb-5">
                Why it works
              </h2>

              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-white">
                  <Check
                    className="text-[#063D30] bg-[#E7BD50] rounded-full p-1"
                    size={25}
                  />
                  Real-time tracking for all members
                </li>

                <li className="flex items-center gap-3 text-white">
                  <Check
                    className="text-[#063D30] bg-[#E7BD50] rounded-full p-1"
                    size={25}
                  />
                  Transparent logs everyone can view
                </li>

                <li className="flex items-center gap-3 text-white">
                  <Check
                    className="text-[#063D30] bg-[#E7BD50] rounded-full p-1"
                    size={25}
                  />
                  Automated reminders via WhatsApp
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="bg-[#063D30] rounded-xl p-6 text-center shadow-lg">
              <h2 className="text-white text-lg md:text-xl font-bold mb-4">
                Ready to launch your chama today?
              </h2>

              <button className="inline-flex items-center gap-2 bg-[#E7BD50] text-[#063D30] font-extrabold px-7 py-3 rounded-lg hover:bg-[#F2CF70] transition">
                Create Your Chama — It's Free
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
