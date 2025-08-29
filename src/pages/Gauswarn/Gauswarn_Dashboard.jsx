import { useState, useRef, useEffect } from "react";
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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Function to handle clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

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

  const periodOptions = ["Last 7 Days", "Last 30 Days", "This Year"];

  return (
    <div className="flex w-full h-screen">
      <Sidebar open={open} setOpen={setOpen} />
      <div className="flex-1 p-6 overflow-y-auto scrollbar-hidden bg-[#FEFBE9]">
        {/* Header Section */}
        <div className="flex flex-col bg-[#FEFBE9] gap-4">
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
        
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center justify-between border border-[#E07A5F] rounded-md px-3 py-2 text-white bg-[#E07A5F] text-xs sm:text-sm cursor-pointer"
                >
                  <span>{selectedPeriod}</span>
                  <svg
                    className={`w-4 h-4 ml-2 transition-transform duration-200 ${isDropdownOpen ? 'transform rotate-180' : ''}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-35 bg-[#FEFBE9] rounded-md shadow-lg z-10 border border-[#E07A5F]">
                    <div className="py-1">
                      {periodOptions.map((option) => (
                        <div
                          key={option}
                          onClick={() => {
                            setSelectedPeriod(option);
                            setIsDropdownOpen(false);
                          }}
                          className={`flex items-center px-4 py-2 cursor-pointer text-sm sm:text-sm hover:bg-[#FBEED7] ${selectedPeriod === option ? 'bg-[#FBEED7] text-[#E07A5F]' : 'text-gray-700'}`}
                        >
                          {selectedPeriod === option && (
                            <svg className="w-3 h-3 mr-2 text-[#E07A5F]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                          {option}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
             
              
              <div className="border border-[#E07A5F] rounded-md px-2 py-1 text-red-700 bg-[#FEFBE9] text-xs sm:text-sm">
                {getDateRange(selectedPeriod)}
              </div>
            </div>
          </div>
        </div>
        {/* Header Section */}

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