export default function OrdersTable({ orders }) {
  return (
    <div
      className="
        bg-white rounded-xl shadow-md w-full 
        max-w-sm sm:max-w-md md:max-w-lg lg:max-w-lg xl:max-w-2xl 
        overflow-hidden
      "
    >
      {/* Header */}
      <div className="bg-[#FEFBE9]px-4 py-3 flex items-center bg-[#C5EBAA] rounded-t-lg -mx-3 -mt-2 px-6 py-2 justify-between">
        <h2 className="font-semibold text-base sm:text-lg">Recent Orders</h2>
      </div>

      <div className="px-3 sm:px-1 py-3 sm:py-4 overflow-x-auto">
        <table className="min-w-full text-left text-[10px] sm:text-xs md:text-sm border-collapse">
          <thead>
            <tr className="text-gray-700 border-b border-gray-300">
              <th className="px-2 sm:px-4 py-2 rounded-tl-md">Order ID</th>
              <th className="px-2 sm:px-4 py-2">Customer</th>
              <th className="px-2 sm:px-4 py-2">Date</th>
              <th className="px-2 sm:px-4 py-2">Amount</th>
              <th className="px-2 sm:px-4 py-2 rounded-tr-md">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr
                key={i}
                className="border-b border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <td className="px-2 sm:px-4 py-2 font-medium text-gray-800">
                  {o.id}
                </td>
                <td className="px-2 sm:px-4 py-2">{o.customer}</td>
                {/* 👇 Date column fix */}
                <td className="px-2 sm:px-4 py-2 whitespace-nowrap">
                  {o.date}
                </td>
                <td className="px-2 sm:px-4 py-2">{o.amount}</td>
                <td className="px-2 sm:px-4 py-2">
                  <span className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs md:text-sm font-medium">
                    <span
                      className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full ${
                        o.status === "Pending"
                          ? "bg-yellow-400"
                          : o.status === "Shipped"
                          ? "bg-blue-500"
                          : "bg-red-500"
                      }`}
                    ></span>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
