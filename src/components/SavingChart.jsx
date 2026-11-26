
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function SavingChart({ data = [], title, label }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

      {/* Chart Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-green-950">
          {title || "Financial Overview"}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          {label || "Monthly financial activity"}
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-72">

        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>

              <defs>
                <linearGradient
                  id="greenGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#16a34a"
                    stopOpacity={0.3}
                  />

                  <stop
                    offset="95%"
                    stopColor="#16a34a"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="amount"
                stroke="#16a34a"
                strokeWidth={3}
                fill="url(#greenGradient)"
              />

            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            No chart data available.
          </div>
        )}

      </div>
    </div>
  );
}

export default SavingChart;
