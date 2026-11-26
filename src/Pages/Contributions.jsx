

import { useState } from "react";
import {
  Search,
  TrendingUp,
  Target,
  Users,
  Wallet,
  ArrowUpRight,
  ChevronDown,
  CheckCircle,
} from "lucide-react";

// Temporary monthly contribution data
const monthlyData = {
  "Last 6 months": [
    { month: "Jun", amount: 10000 },
    { month: "Jul", amount: 22000 },
    { month: "Aug", amount: 31000 },
    { month: "Sep", amount: 18000 },
    { month: "Oct", amount: 25000 },
    { month: "Nov", amount: 42000 },
  ],

  "Last 12 months": [
    { month: "Dec", amount: 12000 },
    { month: "Jan", amount: 18000 },
    { month: "Feb", amount: 15000 },
    { month: "Mar", amount: 27000 },
    { month: "Apr", amount: 22000 },
    { month: "May", amount: 35000 },
    { month: "Jun", amount: 10000 },
    { month: "Jul", amount: 22000 },
    { month: "Aug", amount: 31000 },
    { month: "Sep", amount: 18000 },
    { month: "Oct", amount: 25000 },
    { month: "Nov", amount: 42000 },
  ],
};

// Temporary member payment records
const members = [
  {
    id: 1,
    name: "Mary Wanjiku",
    initials: "MW",
    color: "bg-pink-500",
    status: "Paid",
    amount: 2000,
  },
  {
    id: 2,
    name: "John Kamau",
    initials: "JK",
    color: "bg-blue-600",
    status: "Paid",
    amount: 2000,
  },
  {
    id: 3,
    name: "June",
    initials: "J",
    color: "bg-orange-400",
    status: "Paid",
    amount: 2000,
  },
  {
    id: 4,
    name: "Grace Achieng",
    initials: "GA",
    color: "bg-purple-600",
    status: "Paid",
    amount: 2000,
  },
  {
    id: 5,
    name: "Peter Mwangi",
    initials: "PM",
    color: "bg-indigo-500",
    status: "Paid",
    amount: 2000,
  },
  {
    id: 6,
    name: "Ann Njeri",
    initials: "AN",
    color: "bg-rose-500",
    status: "Paid",
    amount: 2000,
  },
  {
    id: 7,
    name: "David Otieno",
    initials: "DO",
    color: "bg-teal-500",
    status: "Pending",
    amount: 0,
  },
  {
    id: 8,
    name: "Sarah Wambui",
    initials: "SW",
    color: "bg-yellow-500",
    status: "Pending",
    amount: 0,
  },
];

function SummaryCard({ icon: Icon, title, value, footer, positive = false }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-full bg-green-100 p-3 text-green-600">
          <Icon size={24} />
        </div>

        <p className="font-medium text-gray-700">{title}</p>
      </div>

      <h2 className="text-3xl font-semibold text-gray-900 sm:text-4xl">
        {value}
      </h2>

      <p
        className={`mt-3 flex items-center gap-1 text-sm ${
          positive ? "text-green-700" : "text-gray-500"
        }`}
      >
        {footer}

        {positive && <ArrowUpRight size={18} />}
      </p>
    </div>
  );
}

function MonthlyContributionsChart({ data }) {
  const maxAmount = 50000;

  const highestMonth = data.reduce(function (highest, item) {
    return item.amount > highest.amount ? item : highest;
  }, data[0]);

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-900">
          Monthly Contributions
        </h2>

        <div className="relative">
          <select
            value={data.period}
            onChange={data.onPeriodChange}
            className="appearance-none cursor-pointer rounded-lg bg-gray-100 px-4 py-2 pr-9 text-sm outline-none focus:ring-2 focus:ring-green-200"
          >
            <option>Last 6 months</option>
            <option>Last 12 months</option>
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-3"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="flex h-64 gap-3">
        {/* Y Axis */}
        <div className="flex flex-col justify-between pb-7 text-xs text-gray-500">
          <span>50k</span>
          <span>40k</span>
          <span>30k</span>
          <span>20k</span>
          <span>10k</span>
          <span>0</span>
        </div>

        {/* Bars */}
        <div className="relative flex flex-1 items-end justify-between border-b border-gray-200">
          {/* Grid lines */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[1, 2, 3, 4, 5].map(function (line) {
              return (
                <div
                  key={line}
                  className="w-full border-t border-gray-100"
                />
              );
            })}
          </div>

          {data.items.map(function (item, index) {
            return (
              <div
                key={`${item.month}-${index}`}
                className="z-10 flex h-full flex-1 flex-col items-center justify-end px-1"
              >
                <div
                  title={`KSh ${item.amount.toLocaleString("en-KE")}`}
                  className="w-full max-w-14 cursor-pointer rounded-t-lg bg-[#42B477] transition-all duration-300 hover:bg-[#20885A]"
                  style={{
                    height: `${(item.amount / maxAmount) * 85}%`,
                  }}
                />

                <span className="mb-1 mt-3 text-xs text-gray-600 sm:text-sm">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-7 text-sm text-gray-600">
        Peak in {highestMonth.month}: KSh{" "}
        {highestMonth.amount.toLocaleString("en-KE")}
      </p>
    </section>
  );
}

function MembersWhoPaid({ search, setSearch }) {
  const [showAll, setShowAll] = useState(false);

  const filteredMembers = members.filter(function (member) {
    return member.name.toLowerCase().includes(search.toLowerCase());
  });

  const displayedMembers = showAll
    ? filteredMembers
    : filteredMembers.slice(0, 4);

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-900">
          Member Contributions
        </h2>

        <Wallet size={22} className="text-green-600" />
      </div>

      {/* Search */}
      <div className="relative mb-5">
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
          placeholder="Search members..."
          className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
        />
      </div>

      {/* Member List */}
      <div className="divide-y divide-gray-100">
        {displayedMembers.map(function (member) {
          return (
            <div
              key={member.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`${member.color} flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-semibold text-white`}
                >
                  {member.initials}
                </div>

                <div className="min-w-0">
                  <p className="truncate font-medium text-gray-800">
                    {member.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    KSh {member.amount.toLocaleString("en-KE")}
                  </p>
                </div>
              </div>

              <span
                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                  member.status === "Paid"
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {member.status}
              </span>
            </div>
          );
        })}

        {displayedMembers.length === 0 && (
          <p className="py-8 text-center text-gray-500">
            No members found.
          </p>
        )}
      </div>

      {/* View All */}
      {filteredMembers.length > 4 && (
        <button
          onClick={function () {
            setShowAll(function (previous) {
              return !previous;
            });
          }}
          className="mt-5 w-full text-right text-sm font-medium text-green-700 hover:text-green-900"
        >
          {showAll ? "Show less ↑" : "View all members →"}
        </button>
      )}
    </section>
  );
}

function Contributions() {
  const [period, setPeriod] = useState("Last 6 months");
  const [search, setSearch] = useState("");

  const chartData = monthlyData[period];

  const totalCollected = 42000;
  const expectedAmount = 50000;
  const totalMembers = 22;
  const paidMembers = 18;

  const participation = Math.round(
    (paidMembers / totalMembers) * 100,
  );

  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-gray-200 bg-white px-5 py-6 sm:px-8">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 sm:text-4xl">
            Contributions
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor member payments and contribution progress.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-800">
          <CheckCircle size={17} />
          Contribution Overview
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-7 p-5 sm:p-8">
        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            icon={TrendingUp}
            title="This Month Collected"
            value={`KSh ${totalCollected.toLocaleString("en-KE")}`}
            footer="+12% from last month"
            positive={true}
          />

          <SummaryCard
            icon={Target}
            title="Expected"
            value={`KSh ${expectedAmount.toLocaleString("en-KE")}`}
            footer="Target for November 2026"
          />

          <SummaryCard
            icon={Users}
            title="Members Paid"
            value={`${paidMembers} of ${totalMembers}`}
            footer={`${participation}% participation`}
            positive={true}
          />
        </section>

        {/* Chart and Members */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <MonthlyContributionsChart
            data={{
              items: chartData,
              period,
              onPeriodChange: function (e) {
                setPeriod(e.target.value);
              },
            }}
          />

          <MembersWhoPaid
            search={search}
            setSearch={setSearch}
          />
        </section>
      </main>
    </div>
  );
}

export default Contributions;
