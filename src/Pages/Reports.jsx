
import { useState } from "react";
import {
  Search,
  Wallet,
  FileText,
  TrendingUp,
  Download,
  FileSpreadsheet,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", savings: 60000, loans: 85000 },
  { month: "Feb", savings: 95000, loans: 75000 },
  { month: "Mar", savings: 120000, loans: 70000 },
  { month: "Apr", savings: 110000, loans: 160000 },
  { month: "May", savings: 175000, loans: 230000 },
  { month: "Jun", savings: 160000, loans: 120000 },
];

const reports = [
  {
    id: 1,
    name: "Monthly",
    date: "2 Sept 2026",
    size: "1.2MB",
    type: "PDF",
  },
  {
    id: 2,
    name: "Loans",
    date: "28 Aug 2026",
    size: "980KB",
    type: "PDF",
  },
  {
    id: 3,
    name: "Contributions",
    date: "25 Aug 2026",
    size: "750KB",
    type: "PDF",
  },
];

function SummaryCard({ icon: Icon, title, amount, description, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${color}`}
      >
        <Icon size={27} />
      </div>

      <p className="text-gray-600 font-medium">{title}</p>

      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
        {amount}
      </h2>

      <p className="text-green-700 mt-3 text-sm font-medium">
        {description}
      </p>
    </div>
  );
}

function MonthlyReportChart() {
  const maxValue = 250000;

  const chartLines = [250000, 200000, 150000, 100000, 50000, 0];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-2xl font-semibold text-gray-900">
        Monthly Report
      </h2>

      <p className="text-gray-600 text-sm mt-1">
        Savings vs Loans (Last 6 Months)
      </p>

      {/* Chart Legend */}
      <div className="flex justify-end gap-5 mt-6 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-800" />
          Savings
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-300" />
          Loans
        </div>
      </div>

      {/* Chart */}
      <div className="flex gap-3 h-72">

        {/* Y Axis */}
        <div className="flex flex-col justify-between text-xs text-gray-600 pb-7 shrink-0">
          {chartLines.map((value) => (
            <span key={value}>
              {value === 0 ? "0" : `${value / 1000}k`}
            </span>
          ))}
        </div>

        {/* Bars */}
        <div className="flex-1 flex justify-between items-end border-b border-gray-200 relative min-w-0">

          {/* Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {chartLines.map((line) => (
              <div
                key={line}
                className="border-t border-gray-100 w-full"
              />
            ))}
          </div>

          {monthlyData.map((item) => (
            <div
              key={item.month}
              className="flex-1 flex items-end justify-center gap-1 h-full z-10 px-1"
            >
              {/* Savings */}
              <div
                title={`Savings: KSh ${item.savings.toLocaleString("en-KE")}`}
                className="w-1/2 max-w-8 bg-green-800 rounded-t-sm hover:bg-green-900 transition-colors"
                style={{
                  height: `${(item.savings / maxValue) * 90}%`,
                }}
              />

              {/* Loans */}
              <div
                title={`Loans: KSh ${item.loans.toLocaleString("en-KE")}`}
                className="w-1/2 max-w-8 bg-green-300 rounded-t-sm hover:bg-green-400 transition-colors"
                style={{
                  height: `${(item.loans / maxValue) * 90}%`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* X Axis */}
      <div className="flex justify-between ml-10 mt-3 text-sm text-gray-600">
        {monthlyData.map((item) => (
          <span key={item.month} className="flex-1 text-center">
            {item.month}
          </span>
        ))}
      </div>
    </div>
  );
}

function Reports() {
  const [search, setSearch] = useState("");

  const filteredReports = reports.filter((report) =>
    report.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function downloadReport(report) {
    alert(
      `${report.name} report is currently sample data. Actual downloads will be added when report generation is implemented.`
    );
  }

  function exportReport(format) {
    alert(
      `${format} export is not implemented yet. We will add this functionality later.`
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-100">

      {/* Header */}
      <header className="bg-white px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Reports
        </h1>

        {/* Search */}
        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50">
          <Search size={20} className="text-gray-600" />

          <input
            type="text"
            placeholder="Search reports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-28 sm:w-44 outline-none text-sm bg-transparent"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="p-5 sm:p-8 space-y-7">

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          <SummaryCard
            icon={Wallet}
            title="Total Savings"
            amount="KSh 320,000"
            description="▲ +12% from last month"
            color="bg-green-100 text-green-700"
          />

          <SummaryCard
            icon={FileText}
            title="Total Loans"
            amount="KSh 150,000"
            description="▲ +8% from last month"
            color="bg-blue-100 text-blue-700"
          />

          <SummaryCard
            icon={TrendingUp}
            title="Profit"
            amount="KSh 45,000"
            description="▲ +5% from last month"
            color="bg-yellow-100 text-yellow-700"
          />

        </section>

        {/* Chart and Reports */}
        <section className="grid grid-cols-1 xl:grid-cols-5 gap-6">

          {/* Monthly Chart */}
          <div className="xl:col-span-3">
            <MonthlyReportChart />
          </div>

          {/* Right Side */}
          <div className="xl:col-span-2 space-y-6">

            {/* Download Report */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                Download Report
              </h2>

              <p className="text-gray-600 text-sm mt-1 mb-5">
                Export report in your preferred format
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <button
                  onClick={() => exportReport("PDF")}
                  className="bg-[#064B39] hover:bg-[#043A2C] text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-medium transition-colors"
                >
                  <FileText size={21} />
                  PDF
                </button>

                <button
                  onClick={() => exportReport("Excel")}
                  className="border-2 border-[#064B39] text-[#064B39] hover:bg-green-50 rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-medium transition-colors"
                >
                  <FileSpreadsheet size={21} />
                  Excel
                </button>

              </div>
            </div>

            {/* Recent Reports */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-5">
                Recent Reports
              </h2>

              <div className="divide-y divide-gray-100">

                {filteredReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between gap-3 py-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">

                      <div className="w-12 h-12 shrink-0 rounded-full bg-green-100 text-green-800 flex items-center justify-center">
                        <FileText size={24} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-gray-900">
                          {report.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-500">
                          Generated on {report.date} · {report.size}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => downloadReport(report)}
                      title={`Download ${report.name} report`}
                      aria-label={`Download ${report.name} report`}
                      className="shrink-0 p-2 border-2 border-gray-300 rounded-full hover:bg-green-50 hover:border-green-700 transition-colors"
                    >
                      <Download size={21} />
                    </button>
                  </div>
                ))}

                {filteredReports.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No reports found.
                  </p>
                )}

              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}

export default Reports;
