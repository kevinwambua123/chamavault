

import { useState } from "react";
import {
  Search,
  Wallet,
  ClipboardList,
  CircleCheck,
  ChevronRight,
} from "lucide-react";

const applications = [
  {
    id: 1,
    name: "Mary Wanjiku",
    initials: "MW",
    amount: 20000,
    status: "Approved",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "John Kamau",
    initials: "JK",
    amount: 15000,
    status: "Pending",
    color: "bg-blue-600",
  },
  {
    id: 3,
    name: "Grace Achieng",
    initials: "GA",
    amount: 10000,
    status: "Approved",
    color: "bg-purple-600",
  },
  {
    id: 4,
    name: "Peter Mwangi",
    initials: "PM",
    amount: 25000,
    status: "Rejected",
    color: "bg-orange-500",
  },
  {
    id: 5,
    name: "Ann Njeri",
    initials: "AN",
    amount: 12000,
    status: "Pending",
    color: "bg-pink-500",
  },
];

const repaymentProgress = [
  { name: "Home Loan", progress: 70 },
  { name: "School Loan", progress: 45 },
  { name: "Business Loan", progress: 90 },
];

function Loans() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredApplications = applications.filter((application) =>
    application.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const displayedApplications = showAll
    ? filteredApplications
    : filteredApplications.slice(0, 3);

  function getStatusStyle(status) {
    if (status === "Approved") {
      return "bg-green-100 text-green-800";
    }

    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-800";
    }

    return "bg-red-100 text-red-800";
  }

  return (
    <div className="min-h-screen w-full bg-gray-100">

      {/* Header */}
      <header className="bg-white px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-5 shadow-sm">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Loans
        </h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2">
            <Search size={20} className="text-gray-600" />

            <input
              type="text"
              placeholder="Search applications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm w-28 sm:w-44"
            />
          </div>

          <div className="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
            A
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-5 sm:p-8 space-y-7">

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          <div className="bg-[#C9E5CA] rounded-xl p-6 shadow-sm">
            <Wallet size={35} className="text-green-950 mb-5" />

            <p className="text-gray-800 font-medium">
              Total Loans
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-green-950 mt-1">
              KSh 150,000
            </h2>

            <p className="text-green-800 mt-4 text-sm font-medium">
              ▲ +12% from last month
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <ClipboardList size={35} className="text-green-950 mb-5" />

            <p className="text-gray-800 font-medium">
              Active Loans
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
              12
            </h2>

            <p className="text-gray-700 mt-4 text-sm">
              3 new this month
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <CircleCheck size={35} className="text-green-950 mb-5" />

            <p className="text-gray-800 font-medium">
              Total Repaid
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
              KSh 85,000
            </h2>

            <p className="text-green-700 mt-4 text-sm font-medium">
              ▲ +8% from last month
            </p>
          </div>

        </section>

        {/* Applications and Repayment */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* Loan Applications */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">

            <div className="flex items-center justify-between gap-3 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                Loan Applications
              </h2>

              {filteredApplications.length > 3 && (
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="text-green-800 font-medium flex items-center gap-1 text-sm hover:text-green-950"
                >
                  {showAll ? "Show Less" : "View All"}
                  <ChevronRight
                    size={18}
                    className={showAll ? "rotate-90" : ""}
                  />
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[490px]">

                <thead className="bg-gray-100 text-gray-500 text-sm">
                  <tr>
                    <th className="px-3 py-4 font-medium rounded-l-lg">
                      NAME
                    </th>

                    <th className="px-3 py-4 font-medium">
                      AMOUNT
                    </th>

                    <th className="px-3 py-4 font-medium rounded-r-lg">
                      STATUS
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {displayedApplications.map((application) => (
                    <tr key={application.id}>

                      <td className="px-3 py-5">
                        <div className="flex items-center gap-2">
                          <div
                            className={`${application.color} w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold shrink-0`}
                          >
                            {application.initials}
                          </div>

                          <span className="text-sm font-medium text-gray-800 whitespace-nowrap">
                            {application.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-3 py-5 text-sm text-gray-800 whitespace-nowrap">
                        KSh {application.amount.toLocaleString("en-KE")}
                      </td>

                      <td className="px-3 py-5">
                        <span
                          className={`px-3 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${getStatusStyle(
                            application.status
                          )}`}
                        >
                          {application.status}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

              {filteredApplications.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  No loan applications found.
                </p>
              )}
            </div>

          </div>

          {/* Loan Repayment Progress */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-10">
              Loan Repayment Progress
            </h2>

            <div className="space-y-10">
              {repaymentProgress.map((loan) => (
                <div key={loan.name}>

                  <div className="flex justify-between items-center mb-3">
                    <span className="font-medium text-gray-800">
                      {loan.name}
                    </span>

                    <span className="font-medium text-gray-900">
                      {loan.progress}%
                    </span>
                  </div>

                  <div
                    className="w-full h-5 bg-gray-200 rounded-full overflow-hidden"
                    role="progressbar"
                    aria-label={`${loan.name} repayment progress`}
                    aria-valuenow={loan.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full bg-[#45A76A] rounded-full transition-all duration-500"
                      style={{ width: `${loan.progress}%` }}
                    />
                  </div>

                </div>
              ))}
            </div>

          </div>

        </section>

      </main>
    </div>
  );
}

export default Loans;
