const sales = [
  {
    id: 1001,
    cashier: "Ali",
    amount: "Rs 2,500",
    payment: "Cash",
    time: "10:30 AM",
  },
  {
    id: 1002,
    cashier: "Ahmed",
    amount: "Rs 4,200",
    payment: "JazzCash",
    time: "11:15 AM",
  },
  {
    id: 1003,
    cashier: "Ali",
    amount: "Rs 1,800",
    payment: "Cash",
    time: "12:05 PM",
  },
];

function RecentSales() {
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
          mb-5
        "
      >
        <h2
          className="
            text-lg
            font-semibold
          "
        >
          Recent Sales
        </h2>

        <button
          className="
            text-sm
            text-green-700
            hover:underline
          "
        >
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table
          className="
            w-full
            text-sm
          "
        >
          <thead>
            <tr
              className="
                border-b
                text-left
                text-gray-500
              "
            >
              <th className="pb-3">Invoice</th>

              <th className="pb-3">Cashier</th>

              <th className="pb-3">Amount</th>

              <th className="pb-3">Payment</th>

              <th className="pb-3">Time</th>
            </tr>
          </thead>

          <tbody>
            {sales.map((sale) => (
              <tr
                key={sale.id}
                className="
                  border-b
                  last:border-none
                "
              >
                <td className="py-4 font-medium">#{sale.id}</td>

                <td>{sale.cashier}</td>

                <td className="font-medium">{sale.amount}</td>

                <td>
                  <span
                    className={`
                      rounded-full
                      px-3
                      py-1
                      text-xs
                      font-medium

                      ${
                        sale.payment === "Cash"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }
                    `}
                  >
                    {sale.payment}
                  </span>
                </td>

                <td className="text-gray-500">{sale.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentSales;
