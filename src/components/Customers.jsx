export default function Customers() {
  const customers = [
    {
      name: "Rajesh Singh",
      email: "rajesh@example.com",
      orders: 100,
      total: "₹1200",
      img: "/rajesh.png",
    },
    {
      name: "Rajesh Singh",
      email: "rajesh@example.com",
      orders: 100,
      total: "₹1200",
      img: "/rajesh.png",
    },
    {
      name: "Rajesh Singh",
      email: "rajesh@example.com",
      orders: 100,
      total: "₹1200",
      img: "/rajesh.png",
    },
    {
      name: "Rajesh Singh",
      email: "rajesh@example.com",
      orders: 100,
      total: "₹1200",
      img: "/rajesh.png",
    },
    {
      name: "Rajesh Singh",
      email: "rajesh@example.com",
      orders: 100,
      total: "₹1200",
      img: "/rajesh.png",
    },
  ];

  return (
    <div className="w-full max-w-2xl bg-[#FEFBE9]" >
      <h2 className="mb-2  font-semibold text-sm sm:text-base px-3 py-2 rounded-md">
        Top Customers
      </h2>

      <div className="flex flex-col gap-2">
        {customers.map((c, i) => (
          <div
            key={i}
            className="flex flex-row items-center gap-3 bg-white border-l-4 border-red-500 p-2 rounded-md shadow-sm"
          >

            <img
              src={c.img}
              alt={c.name}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-md object-cover flex-shrink-0"
            />

            <div className="flex-1 text-xs sm:text-sm md:text-[0.9rem]">
              <h3 className="font-semibold text-gray-700 text-sm sm:text-base">
                {c.name}
              </h3>
              <p className="text-gray-500 text-xs sm:text-sm">{c.email}</p>
              <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 font-normal mt-3 text-gray-500 text-[11px] sm:text-xs">
                <span>
                  No. Of Orders <b className="text-gray-700">{c.orders}</b>
                </span>
                <span>
                  Total Purchase <b className="text-black">{c.total}</b>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
