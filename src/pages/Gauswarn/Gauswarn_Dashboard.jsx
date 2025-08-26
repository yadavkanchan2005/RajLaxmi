import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/GauswarnSidebar";
import Chart from "../../components/Chart";
import OrdersTable from "../../components/OrdersTable";
import Customers from "../../components/Customers";
import Products from "../../components/Products";
import rajlxmi from "../../assets/Swap.png"
import randhir from "../../assets/randhir.png"


export default function Gauswarn_Dashboard() {
  const [open, setOpen] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("Last 7 Days");


  const getDateRange = (period) => {
    const today = new Date();
    const options = { month: 'short', day: 'numeric' };

    let startDate;
    let endDate = today.toLocaleDateString('en-US', options);

    switch (period) {
      case 'Last 7 Days':
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 6);
        break;
      case 'Last 30 Days':
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 29);
        break;
      case 'This Year':
        startDate = new Date(today.getFullYear(), 0, 1);
        break;
      default:
        startDate = today;
    }

    return `${startDate.toLocaleDateString('en-US', options)} – ${endDate}`;
  };

  const orders = [
    { id: "10234", customer: "John Doe", date: "06-08-25", amount: "$500.00", status: "Pending" },
    { id: "10235", customer: "Jane Doe", date: "06-08-25", amount: "$200.00", status: "Shipped" },
    { id: "10234", customer: "John Doe", date: "06-08-25", amount: "$500.00", status: "Pending" },
    { id: "10235", customer: "Jane Doe", date: "06-08-25", amount: "$200.00", status: "Shipped" },
    { id: "10234", customer: "John Doe", date: "06-08-25", amount: "$500.00", status: "Pending" },
    { id: "10235", customer: "Jane Doe", date: "06-08-25", amount: "$200.00", status: "Shipped" },
    { id: "10234", customer: "John Doe", date: "06-08-25", amount: "$500.00", status: "Pending" },
    { id: "10235", customer: "Jane Doe", date: "06-08-25", amount: "$200.00", status: "Shipped" },
    { id: "10234", customer: "John Doe", date: "06-08-25", amount: "$500.00", status: "Pending" },
    { id: "10235", customer: "Jane Doe", date: "06-08-25", amount: "$200.00", status: "Shipped" },
    { id: "10234", customer: "John Doe", date: "06-08-25", amount: "$500.00", status: "Cancel" },
  ];

  return (
  <div className="min-h-screen w-full bg-[#FEFBE9] flex">
      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Main Content */}
      <div className="flex-1 p-6 transition-all duration-300">
        {/* Header Section  */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 bg-[#FEFBE9] sm:gap-4">
            <Link
              to="/Rajlaxmi_Dashboard"
              className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm"
            >
              <img src={rajlxmi} alt="Rajlaxmi Dashboard" className="w-4 h-4" />
              Rajlaxmi Dashboard
            </Link>
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src={randhir}
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="font-medium text-xs sm:text-sm">
                Randhir Kumar
              </span>
            </div>
          </div>



          <div className="w-full flex flex-wrap items-center justify-between gap-2 px-6 py-4 bg-[#FEFBE9] sm:gap-3">
            <h1 className="text-lg font-bold text-gray-800 sm:text-xl">Dashboard</h1>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <select
                className="border border-[#E07A5F] rounded-md px-2 py-1 text-white bg-[#E07A5F] text-xs sm:text-sm"
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
              >
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
              <div className="border border-[#E07A5F] rounded-md px-2 py-1 text-red-700 bg-[#FEFBE9] text-xs sm:text-sm">
                {getDateRange(selectedPeriod)}
              </div>
            </div>
          </div>
        </div>
        {/*  Header Section */}



        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="p-6 rounded-2xl shadow-md flex items-center gap-4 bg-[#B5E2FA]">
            <img src="/user.png" alt="Users" className="w-10 h-10" />
            <div>
              <h4 className="text-sm font-medium">Total Users</h4>
              <p className="text-xl font-bold">1,235</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl shadow-md flex items-center gap-4 bg-[#C5EBAA]">
            <img src="/cart.png" alt="Orders" className="w-10 h-10" />
            <div>
              <h4 className="text-sm font-medium">Total Orders</h4>
              <p className="text-xl font-bold">1,235</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl shadow-md flex items-center gap-4 bg-[#F7D486]">
            <img src="/profit.png" alt="Profit" className="w-10 h-10" />
            <div>
              <h4 className="text-sm font-medium">Total Profit</h4>
              <p className="text-xl font-bold">1,235</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl shadow-md flex items-center gap-4 bg-[#D8BFD8]">
            <img src="/sales.png" alt="Sales" className="w-10 h-10" />
            <div>
              <h4 className="text-sm font-medium">Total Sales</h4>
              <p className="text-xl font-bold">1,235</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Chart />
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Recent Orders */}
          <div className="w-full">
            <OrdersTable orders={orders} />
          </div>

          {/* Top Customers */}
          <div className="w-full">
            <Customers />
          </div>
        </div>
        <div className="mt-4">
          <Products />
        </div>
      </div>
    </div>
  );
}