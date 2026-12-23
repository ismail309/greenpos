import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  {
    day: "Mon",
    sales: 12000,
  },
  {
    day: "Tue",
    sales: 18000,
  },
  {
    day: "Wed",
    sales: 15000,
  },
  {
    day: "Thu",
    sales: 25000,
  },
  {
    day: "Fri",
    sales: 22000,
  },
  {
    day: "Sat",
    sales: 32000,
  },
  {
    day: "Sun",
    sales: 28000,
  },
];

function SalesOverview() {
  return (
    <section
      className="
        rounded-2xl
        border
        bg-white
        p-6
        shadow-sm
      "
    >
      {/* Header */}
      <div
        className="
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <div>
          <h2
            className="
              text-lg
              font-semibold
            "
          >
            Sales Overview
          </h2>

          <p
            className="
              text-sm
              text-gray-500
              mt-1
            "
          >
            Sales performance
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          className="
            hidden
            sm:flex
            gap-2
          "
        >
          <button
            className="
              rounded-lg
              bg-green-100
              px-3
              py-1
              text-sm
              text-green-700
            "
          >
            7 Days
          </button>

          <button
            className="
              rounded-lg
              px-3
              py-1
              text-sm
              text-gray-500
              hover:bg-gray-100
            "
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis />

            <Tooltip />

            <Line type="monotone" dataKey="sales" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default SalesOverview;
