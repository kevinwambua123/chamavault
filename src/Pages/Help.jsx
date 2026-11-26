
import { useState } from "react";

import {
  Search,
  ShieldPlus,
  CreditCard,
  Banknote,
  Headset,
  Mail,
  Phone,
  MapPin,
  Plus,
  Minus
} from "lucide-react";

function HelpCentre() {

  let [search, setSearch] = useState("");
  let [openFaq, setOpenFaq] = useState(0);

  let faqs = [
    {
      question: "How do I join a chama?",
      answer: (
        <>
          To join a chama, navigate to{" "}
          <span className="text-[#C99E24] font-bold">
            Categories → Browse Chamas
          </span>
          {" "}select a chama, then click Join and complete the membership
          requirements. You'll receive a confirmation once approved by the admin.
        </>
      )
    },
    {
      question: "How do I make a contribution with M-Pesa?",
      answer:
        "Go to your contributions section, select Make Contribution, enter the amount and follow the M-Pesa payment instructions."
    },
    {
      question: "How do I request a loan?",
      answer:
        "Navigate to the Loans section, select Request Loan, enter the amount and repayment details, then submit your request for approval."
    },
    {
      question: "How are payouts calculated?",
      answer:
        "Payouts are calculated according to your chama's contribution cycle, group rules and agreed payout schedule."
    },
    {
      question: "How do I add members?",
      answer:
        "Open your chama dashboard, navigate to Members and use the Invite Members option to share an invitation."
    }
  ];

  return (
    <section className="min-h-screen bg-[#F4F5F4] py-12 px-5 md:px-10 mb-9">

      <div className="max-w-[1200px] mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-7">

          <h1 className="text-4xl md:text-5xl font-extrabold text-[#063D30] mb-1">
            Help Centre
          </h1>

          <p className="text-gray-600 text-lg">
            How can we help you?
          </p>

        </div>


        {/* ================= SEARCH BAR ================= */}
        <div className="max-w-[700px] mx-auto mb-8">

          <div className="flex items-center bg-white border-2 border-gray-200 rounded-xl shadow-sm p-1.5">

            <Search size={21} className="text-gray-400 ml-2 shrink-0" />

            <input
              type="text"
              placeholder="Search help articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none px-3 py-2 text-sm text-gray-700"
            />

            <button
              className="bg-[#E7BD50] text-[#063D30] px-6 py-2 rounded-lg font-bold hover:bg-[#D6AA46] transition"
            >
              Search
            </button>

          </div>

        </div>


        {/* ================= CATEGORY CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* GETTING STARTED */}
          <div className="relative bg-white rounded-xl shadow-md border border-gray-200 p-5 text-center overflow-hidden hover:-translate-y-1 transition">

            <div className="absolute top-0 left-[20%] right-[20%] h-1 bg-[#E7BD50] rounded-b-full"></div>

            <ShieldPlus
              size={34}
              className="text-[#C9A21D] mx-auto mb-2"
            />

            <h2 className="text-lg font-extrabold text-[#063D30] mb-1">
              Getting Started
            </h2>

            <p className="text-gray-600 text-sm">
              Learn how to create or join a chama and get set up in minutes.
            </p>

          </div>


          {/* CONTRIBUTIONS */}
          <div className="relative bg-white rounded-xl shadow-md border border-gray-200 p-5 text-center overflow-hidden hover:-translate-y-1 transition">

            <div className="absolute top-0 left-[20%] right-[20%] h-1 bg-[#E7BD50] rounded-b-full"></div>

            <CreditCard
              size={34}
              className="text-[#C9A21D] mx-auto mb-2"
            />

            <h2 className="text-lg font-extrabold text-[#063D30] mb-1">
              Contributions & Payments
            </h2>

            <p className="text-gray-600 text-sm">
              Manage payments, view history, and pay via M-Pesa with ease.
            </p>

          </div>


          {/* LOANS */}
          <div className="relative bg-white rounded-xl shadow-md border border-gray-200 p-5 text-center overflow-hidden hover:-translate-y-1 transition">

            <div className="absolute top-0 left-[20%] right-[20%] h-1 bg-[#E7BD50] rounded-b-full"></div>

            <Banknote
              size={34}
              className="text-[#C9A21D] mx-auto mb-2"
            />

            <h2 className="text-lg font-extrabold text-[#063D30] mb-1">
              Loans & Payouts
            </h2>

            <p className="text-gray-600 text-sm">
              Understand loan eligibility, repayments, and how payouts are calculated.
            </p>

          </div>

        </div>


        {/* ================= FAQ AND CONTACT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* FAQ SECTION */}
          <div className="lg:col-span-7">

            <h2 className="text-2xl font-extrabold text-[#063D30] mb-4">
              Frequently Asked Questions
            </h2>

            <div className="space-y-2">

              {faqs.filter((faq) =>
                faq.question.toLowerCase().includes(search.toLowerCase()) ||
                (typeof faq.answer === "string" &&
                  faq.answer.toLowerCase().includes(search.toLowerCase()))
              ).map((faq, index) => (

                <div
                  key={index}
                  className={`bg-white rounded-lg border-2 shadow-sm overflow-hidden transition ${
                    openFaq === index
                      ? "border-[#063D30]"
                      : "border-gray-200"
                  }`}
                >

                  {/* QUESTION */}
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="w-full flex items-center justify-between gap-3 p-3 text-left"
                  >

                    <span className="font-bold text-[#063D30] text-sm md:text-base">
                      {faq.question}
                    </span>

                    <span className="bg-[#E7BD50] rounded-full p-0.5 shrink-0">
                      {openFaq === index ? (
                        <Minus size={16} className="text-[#063D30]" />
                      ) : (
                        <Plus size={16} className="text-[#063D30]" />
                      )}
                    </span>

                  </button>


                  {/* ANSWER */}
                  {openFaq === index && (

                    <div className="px-3 pb-4 text-sm text-gray-700 leading-relaxed border-t border-gray-100 pt-2">

                      {faq.answer}

                    </div>

                  )}

                </div>

              ))}

              {faqs.filter((faq) =>
                faq.question.toLowerCase().includes(search.toLowerCase()) ||
                (typeof faq.answer === "string" &&
                  faq.answer.toLowerCase().includes(search.toLowerCase()))
              ).length === 0 && (

                <p className="bg-white p-5 rounded-lg text-gray-500 text-center">
                  No matching help articles found.
                </p>

              )}

            </div>

          </div>


          {/* CONTACT SUPPORT */}
          <div className="lg:col-span-5">

            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">

              {/* TITLE */}
              <div className="flex items-center gap-3 mb-4">

                <Headset
                  size={28}
                  className="text-[#C9A21D]"
                />

                <h2 className="text-xl font-extrabold text-[#063D30]">
                  Contact support
                </h2>

              </div>


              {/* CONTACT DETAILS */}
              <div className="space-y-4 mb-5">

                <a
                  href="mailto:support@chamavault.co.ke"
                  className="flex items-center gap-3 text-gray-700 hover:text-[#C99E24] transition text-sm"
                >

                  <Mail size={19} className="text-[#C9A21D]" />

                  support@chamavault.co.ke

                </a>


                <a
                  href="tel:+254712345678"
                  className="flex items-center gap-3 text-gray-700 hover:text-[#C99E24] transition text-sm"
                >

                  <Phone size={19} className="text-[#C9A21D]" />

                  +254 712 345 678

                </a>


                <div className="flex items-center gap-3 text-gray-700 text-sm">

                  <MapPin size={19} className="text-[#C9A21D]" />

                  Nairobi, Kenya

                </div>

              </div>


              {/* CHAT BUTTON */}
              <a
                href="https://wa.me/254712345678"
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-[#E7BD50] text-[#063D30] text-center py-3 rounded-lg font-extrabold hover:bg-[#D6AA46] transition"
              >
                Chat with us
              </a>


              {/* RESPONSE TIME */}
              <p className="text-gray-600 text-xs text-center mt-4 leading-5">
                We typically respond within a few hours,
                Monday–Friday, 8am–6pm EAT.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HelpCentre;
