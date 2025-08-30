import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/GauswarnSidebar';
import rajlaxmi from "../../assets/Swap.png"
import randhir from "../../assets/randhir.png"

export default function OrdersHistory_Gauswarn() {
    const [open, setOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [filterStatus, setFilterStatus] = useState('All');
    const ordersPerPage = 10;

    const allOrders = [
        { id: "#ORD1001", customer: "Ravi Sharma", date: "09-Apr-2025", amount: "₹2,499", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1002", customer: "Ravi Sharma", date: "08-Apr-2025", amount: "₹1,200", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1003", customer: "Ravi Sharma", date: "07-Apr-2025", amount: "₹3,500", paymentStatus: "Paid", orderStatus: "Delivered" },
        { id: "#ORD1004", customer: "Ravi Sharma", date: "06-Apr-2025", amount: "₹850", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1005", customer: "Ravi Sharma", date: "05-Apr-2025", amount: "₹5,100", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1006", customer: "Ravi Sharma", date: "04-Apr-2025", amount: "₹700", paymentStatus: "Paid", orderStatus: "Delivered" },
        { id: "#ORD1007", customer: "Ravi Sharma", date: "03-Apr-2025", amount: "₹2,800", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1008", customer: "Ravi Sharma", date: "02-Apr-2025", amount: "₹4,200", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1009", customer: "Ravi Sharma", date: "01-Apr-2025", amount: "₹1,550", paymentStatus: "Paid", orderStatus: "Delivered" },
        { id: "#ORD1010", customer: "Ravi Sharma", date: "31-Mar-2025", amount: "₹950", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1011", customer: "Ravi Sharma", date: "30-Mar-2025", amount: "₹2,100", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1012", customer: "Ravi Sharma", date: "29-Mar-2025", amount: "₹1,750", paymentStatus: "Paid", orderStatus: "Delivered" },
        { id: "#ORD1013", customer: "Ravi Sharma", date: "28-Mar-2025", amount: "₹3,300", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1014", customer: "Ravi Sharma", date: "27-Mar-2025", amount: "₹4,800", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1015", customer: "Ravi Sharma", date: "26-Mar-2025", amount: "₹1,900", paymentStatus: "Paid", orderStatus: "Delivered" },
        { id: "#ORD1016", customer: "Ravi Sharma", date: "25-Mar-2025", amount: "₹2,700", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1017", customer: "Ravi Sharma", date: "24-Mar-2025", amount: "₹1,150", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1018", customer: "Ravi Sharma", date: "23-Mar-2025", amount: "₹2,500", paymentStatus: "Paid", orderStatus: "Delivered" },
        { id: "#ORD1019", customer: "Ravi Sharma", date: "22-Mar-2025", amount: "₹980", paymentStatus: "Paid", orderStatus: "Pending" },
        { id: "#ORD1020", customer: "Ravi Sharma", date: "21-Mar-2025", amount: "₹3,600", paymentStatus: "Paid", orderStatus: "Shipped" },
        { id: "#ORD1021", customer: "Ravi Sharma", date: "20-Mar-2025", amount: "₹4,400", paymentStatus: "Paid", orderStatus: "Delivered" },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-yellow-400";
            case "Shipped": return "bg-blue-400";
            case "Delivered": return "bg-green-400";
            default: return "bg-gray-400";
        }
    };

    const filteredOrders = allOrders.filter(order => {
        const matchesSearchTerm = (
            order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchTerm.toLowerCase())
        );
        const matchesFilter = filterStatus === 'All' || order.orderStatus === filterStatus;
        return matchesSearchTerm && matchesFilter;
    });

    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);

    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="flex w-full h-screen">

            <Sidebar open={open} setOpen={setOpen} />
            <main className="flex-1 p-4 md:p-6 overflow-y-auto scrollbar-hidden bg-[#FEFBE9]">
        
                <div className="flex flex-col bg-[#FEFBE9] gap-4">
                    <div className="flex items-center justify-end gap-2 px-4 py-2 bg-[#FEFBE9] flex-wrap">
                        <Link to='/Rajlaxmi_Dashboard'
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm">
                            <img src={rajlaxmi} alt="Gauswarn_Dashboard" className="w-4 h-4" />
                            Rajlaxmi Dashboard
                        </Link>
                        <div className="flex items-center gap-1 cursor-pointer">
                            <img
                                src={randhir}
                                alt="Admin"
                                className="w-6 h-6 rounded-full object-cover"
                            />
                            <span className="font-medium text-xs hidden sm:inline">Randhir Kumar</span>
                        </div>
                    </div>
                </div>

                {/* Orders History Content */}
                <div className="mt-4 p-4 py-5 bg-white rounded-lg shadow-md">
                    <div className="bg-[#C5EBAA] felx-wrap rounded-t-lg -mx-4 -mt-5 px-4 py-2">
                        <h2 className="text-sm font-semibold text-gray-800">Orders History</h2>
                    </div>

                    <div className="bg-white p-4 pt-3 rounded-b-lg">
                        <div className="flex flex-col sm:flex-row items-center justify-between mb-2 gap-2">
                            <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
                                <select
                                    className="border border-[#70707080] rounded-md px-2 py-1 text-gray-700 text-xs w-full sm:w-auto"
                                    onChange={(e) => {
                                        setFilterStatus(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    value={filterStatus}
                                >
                                    <option value="All">All</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                </select>
                                <div className="relative w-full sm:w-auto">
                                    <input
                                        type="text"
                                        placeholder="search by order ID, customer Name"
                                        className="border border-[#70707080] rounded-md pl-8 pr-2 py-1 w-full text-xs"
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                    <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-2 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap ">Order ID</th>
                                        <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap ">Customer Name</th>
                                        <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap sm:table-cell">Order Date</th>
                                        <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap sm:table-cell">Total Amount</th>
                                        <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap sm:table-cell">Payment Status</th>
                                        <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Order Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {currentOrders.map((order, index) => (
                                        <tr key={index}>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-center font-medium text-gray-900 whitespace-nowrap">{order.id}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-center text-gray-500 whitespace-nowrap">{order.customer}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-center text-gray-500 whitespace-nowrap sm:table-cell">{order.date}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-center text-gray-500 whitespace-nowrap sm:table-cell">{order.amount}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-center text-gray-500 whitespace-nowrap sm:table-cell">{order.paymentStatus}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-center text-gray-500">
                                                <span className="flex items-center justify-center gap-1">
                                                    <span className={`w-2 h-2 rounded-full ${getStatusColor(order.orderStatus)}`}></span>
                                                    {order.orderStatus}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-2 flex justify-start items-center gap-2 text-xs">
                            <button
                                className={`px-2 py-1 rounded-md ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => setCurrentPage(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                &larr;
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
                                <button
                                    key={pageNumber}
                                    onClick={() => paginate(pageNumber)}
                                    className={`px-2 py-2 rounded-md ${currentPage === pageNumber ? 'bg-[#E07A5F] text-white' : ''}`}
                                >
                                    {pageNumber}
                                </button>
                            ))}
                            <button
                                className={`px-2 py-2 rounded-md ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                &rarr;
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}