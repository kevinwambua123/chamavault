

import { useState } from "react";
import {
  Wallet,
  CalendarDays,
  Crosshair,
  ArrowUpRight,
  Search,
  UserRound,
  CheckCircle,
} from "lucide-react";

// Temporary chart data
const chartData = {
  "Jun - Nov 2026": {
    months: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    points: [
      [25, 190],
      [105, 157],
      [190, 159],
      [275, 108],
      [360, 80],
      [445, 25],
    ],
    description: "Savings have been steadily increasing over the last 6 months.",
  },

  "Jan - Jun 2026": {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    points: [
      [25, 190],
      [105, 175],
      [190, 145],
      [275, 130],
      [360, 95],
      [445, 65],
    ],
    description: "Your savings increased during the first half of 2026.",
  },

  "Jul - Dec 2025": {
    months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    points: [
      [25, 190],
      [105, 180],
      [190, 165],
      [275, 140],
      [360, 120],
      [445, 100],
    ],
    description: "Your savings showed gradual growth during this period.",
  },
};

// Temporary transaction data
const initialTransactions = [
  {
    id: 1,
    name: "Mary Wanjiku",
    initials: "MW",
    date: "15 Nov 2026",
    time: "09:30 AM",
    amount: 2000,
    color: "bg-green-100 text-green-700",
  },
  {
    id: 2,
    name: "John Kamau",
    initials: "JK",
    date: "10 Nov 2026",
    time: "02:20 PM",
    amount: 1500,
    color: "bg-sky-100 text-sky-700",
  },
  {
    id: 3,
    name: "June",
    initials: "JN",
    date: "02 Nov 2026",
    time: "11:10 AM",
    amount: 1500,
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 4,
    name: "Grace Achieng",
    initials: "GA",
    date: "28 Oct 2026",
    time: "10:15 AM",
    amount: 2500,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 5,
    name: "Peter Mwangi",
    initials: "PM",
    date: "20 Oct 2026",
    time: "03:45 PM",
    amount: 1000,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    id: 6,
    name: "Mary Wanjiku",
    initials: "MW",
    date: "15 Oct 2026",
    time: "09:00 AM",
    amount: 2000,
    color: "bg-green-100 text-green-700",
  },
];

// Summary Card
function SummaryCard({ icon: Icon, title, value, footer, progress }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-800">
          <Icon size={29} />
        </div>

        <p className="text-base font-medium text-stone-500">{title}</p>
      </div>

      <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        {value}
      </h2>

      {progress !== undefined ? (
        <>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-stone-300">
            <div
              className="h-full rounded-full bg-green-700 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-stone-500">{footer}</p>
        </>
      ) : (
        <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-800">
          {footer}
          <ArrowUpRight size={19} />
        </p>
      )}
    </div>
  );
}

// Savings Chart
function SavingsChart() {
  const [period, setPeriod] = useState("Jun - Nov 2026");

  const selectedData = chartData[period];

  const chartPath = selectedData.points
    .map(function (point, index) {
      return `${index === 0 ? "M" : "L"} ${point[0]} ${point[1]}`;
    })
    .join(" ");

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-slate-900">
          My Savings Trend
        </h3>

        <select
          value={period}
          onChange={function (e) {
            setPeriod(e.target.value);
          }}
          className="rounded-lg bg-stone-100 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-200"
        >
          {Object.keys(chartData).map(function (periodOption) {
            return (
              <option key={periodOption} value={periodOption}>
                {periodOption}
              </option>
            );
          })}
        </select>
      </div>

      <svg
        viewBox="0 0 470 245"
        className="h-auto w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M 15 10 V 210 H 465"
          fill="none"
          stroke="#A9A29B"
          strokeWidth="2.5"
        />

        <path
          d={chartPath}
          fill="none"
          stroke="#176B43"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {selectedData.points.map(function (point, index) {
          return (
            <circle
              key={index}
              cx={point[0]}
              cy={point[1]}
              r="4.5"
              fill="#176B43"
            />
          );
        })}

        {selectedData.months.map(function (month, index) {
          return (
            <text
              key={month}
              x={selectedData.points[index][0]}
              y="237"
              textAnchor="middle"
              fontSize="17"
              fill="#77736D"
            >
              {month}
            </text>
          );
        })}
      </svg>

      <p className="mt-3 text-sm text-gray-600">
        {selectedData.description}
      </p>
    </section>
  );
}

// Recent Transactions
function RecentTransactions() {
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");

  const filteredTransactions = initialTransactions.filter(
    function (transaction) {
      return transaction.name
        .toLowerCase()
        .includes(search.toLowerCase());
    },
  );

  const displayedTransactions = showAll
    ? filteredTransactions
    : filteredTransactions.slice(0, 3);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-slate-900">
          Recent Savings Transactions
        </h3>

        <button
          onClick={function () {
            setShowAll(function (previous) {
              return !previous;
            });
          }}
          className="text-sm font-medium text-green-800 hover:underline"
        >
          {showAll ? "Show less" : "View all"}
        </button>
      </div>

      {/* Search Transactions */}
      <div className="relative mb-6">
        <Search
          size={19}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={search}
          onChange={function (e) {
            setSearch(e.target.value);
          }}
          placeholder="Search transactions by member..."
          className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
        />
      </div>

      {/* Transaction List */}
      <div className="space-y-7">
        {displayedTransactions.map(function (transaction) {
          return (
            <div
              key={transaction.id}
              className="flex items-center gap-3"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${transaction.color}`}
              >
                {transaction.initials}
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="truncate font-semibold text-gray-900">
                  {transaction.name}
                </h4>

                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  Deposit · {transaction.date} · {transaction.time}
                </p>
              </div>

              <p className="whitespace-nowrap text-sm font-bold text-green-800 sm:text-lg">
                +KSh {transaction.amount.toLocaleString("en-KE")}
              </p>
            </div>
          );
        })}

        {displayedTransactions.length === 0 && (
          <div className="py-8 text-center">
            <UserRound
              size={35}
              className="mx-auto mb-2 text-gray-300"
            />

            <p className="font-semibold text-gray-700">
              No transactions found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Try searching for another member.
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-gray-100 pt-4 text-sm text-gray-500">
        Showing {displayedTransactions.length} of{" "}
        {filteredTransactions.length} transactions
      </div>
    </section>
  );
}

// Main Savings Page
function Savings() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="flex min-h-24 items-center justify-between border-b border-gray-100 bg-white px-5 py-5 sm:px-8 lg:px-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            My Savings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor your savings and contributions.
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-800 sm:flex">
          <CheckCircle size={17} />
          Savings Overview
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-7 p-5 sm:p-7 lg:p-10">
        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            icon={Wallet}
            title="My Total Savings"
            value="KSh 48,500"
            footer="+12% from last month"
          />

          <SummaryCard
            icon={CalendarDays}
            title="This Month"
            value="KSh 5,000"
            footer="+8% vs last month"
          />

          <SummaryCard
            icon={Crosshair}
            title="Target Progress"
            value="65%"
            footer="Goal: KSh 75,000"
            progress={65}
          />
        </section>

        {/* Chart and Transactions */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <SavingsChart />
          <RecentTransactions />
        </section>
      </main>
    </div>
  );
}

export default Savings;
