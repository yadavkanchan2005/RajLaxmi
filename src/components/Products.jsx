export default function Products() {
  const products = [
    {
      name: "Organic Jaggery Powder",
      price: "₹ 54.00",
      qty: "500gm",
      img: "/product.png",
    },
    {
      name: "Natural Honey",
      price: "₹ 220.00",
      qty: "250ml",
      img: "/product.png",
    },
    {
      name: "Organic Turmeric",
      price: "₹ 80.00",
      qty: "200gm",
      img: "/product.png",
    },
    {
      name: "Wheat Flour",
      price: "₹ 120.00",
      qty: "5kg",
      img: "/product.png",
    },
    {
      name: "Brown Rice",
      price: "₹ 450.00",
      qty: "10kg",
      img: "/product.png",
    },
    {
      name: "Brown Rice",
      price: "₹ 450.00",
      qty: "10kg",
      img: "/product.png",
    },

  ];
  

return (
    <div className="mt-5 w-full bg-[#FEFBE9]">
      <h2 className="mb-4 font-semibold text-lg">Top Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {products.map((p, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="w-full aspect-w-2  aspect-h-2">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold text-gray-800 mb-2">
                {p.name}
              </h3>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Price<br></br> <b className="text-black">{p.price}</b></span>
                <span>Qty <br></br><b className="text-black">{p.qty}</b></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
