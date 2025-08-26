import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/RajlaxmiSidebar';
import rajlaxmiLogo from '../assets/Swap.png';
import randhirProfile from '../assets/randhir.png';
import search from '../assets/search.png'
import add from '../assets/Plus.png'
import eyeIcon from "../assets/Eye.png";
import editIcon from "../assets/edit.png";
import deleteIcon from "../assets/Trash.png";
import rakesh from '../assets/rakesh.png';


const CustomerPage = () => {
    const [open, setOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [filterLocation, setFilterLocation] = useState('All');

    const customersPerPage = 10;

    const allCustomers = [
        { id: 1, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 2, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 3, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 4, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 5, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 6, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 7, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 8, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 9, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 10, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 11, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 12, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 13, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 14, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 15, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 16, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 17, name: 'Rakesh Mishra', location: 'Delhi', orders: 5 },
        { id: 18, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 19, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
        { id: 20, name: 'Rakesh Mishra', location: 'Sawayinchester', orders: 5 },
    ];


    const filteredCustomers = allCustomers.filter(customer => {
        const matchesSearchTerm = customer.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterLocation === 'All' || customer.location === filterLocation;
        return matchesSearchTerm && matchesFilter;
    });

    const indexOfLastCustomer = currentPage * customersPerPage;
    const indexOfFirstCustomer = indexOfLastCustomer - customersPerPage;
    const currentCustomers = filteredCustomers.slice(indexOfFirstCustomer, indexOfLastCustomer);
    const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };


    return (

        <div className="flex w-full min-h-screen bg-[#FEFBE9]">
            <Sidebar open={open} setOpen={setOpen} />

            <div className={`flex-1 flex flex-col p-4 transition-all duration-300 overflow-y-auto`}>

                {/* Header Section */}
                <div className="flex flex-col">
                    <div className="flex items-center justify-end gap-2 px-2 bg-[#FEFBE9] flex-wrap">
                        <Link to='/Gauswarn_Dashboard'
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm">
                            <img src={rajlaxmiLogo} alt="Gauswarn_Dashboard" className="w-4 h-4" />
                            Gauswarn Dashboard
                        </Link>
                        <div className="flex items-center gap-1 cursor-pointer">
                            <img
                                src={randhirProfile}
                                alt="Admin"
                                className="w-6 h-6 rounded-full object-cover"
                            />
                            <span className="font-medium text-xs hidden sm:inline">Randhir Kumar</span>
                        </div>
                    </div>
                    <div className="flex justify-end pr-2 mt-2">
                        <Link
                            to='/add-customers'
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-2 rounded-md hover:bg-[#4B2E2E] text-xs"
                        >

                            <img src={add} alt="Add" className="w-3 h-3" />
                            <span className="hidden sm:inline">Add customer</span>
                        </Link>
                    </div>
                </div>

                <div className="mt-2 p-3 bg-white rounded-lg shadow-md mb-4 flex-grow flex flex-col">
                    <div className="bg-[#C5EBAA] rounded-t-lg -mx-3 -mt-3 px-3 py-2">
                        <h2 className="text-sm font-semibold text-gray-800">Customers</h2>
                    </div>

                    <div className="bg-white p-3 pt-2 rounded-b-lg flex-1 flex flex-col">
                        <div className="flex flex-col sm:flex-row items-center justify-between mb-2 gap-2">
                            <div className="flex flex-col sm:flex-row items-center gap-2 py-2 w-full sm:w-auto">
                                <select
                                    className="border border-[#E5E7EB] rounded-md px-2 py-1 text-gray-700 text-xs w-full sm:w-auto"
                                    onChange={(e) => {
                                        setFilterLocation(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    value={filterLocation}
                                >
                                    <option value="All">Filter By Location</option>
                                    <option value="Sawayinchester">Sawayinchester</option>
                                    <option value="Kolkata">Kolkata</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Mumbai">Mumbai</option>
                                </select>
                                <div className="relative w-full sm:w-auto">
                                    <input
                                        type="text"
                                        placeholder="Search By Name"
                                        className="border border-[#E5E7EB] rounded-md pl-7 pr-2 py-1 w-full text-xs"
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                    <img src={search} alt="Search" className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400" />
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-md">
                            <table className="min-w-[760px] md:min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50 sticky top-0">
                                    <tr>
                                        <th className="px-2 py-1 text-left text-xs font-medium text-[#707070] uppercase tracking-wider">Name</th>
                                        <th className="px-2 py-1 text-center text-xs font-medium text-[#707070] uppercase tracking-wider">Location</th>
                                        <th className="px-2 py-1 text-center text-xs font-medium text-[#707070] uppercase tracking-wider">Orders</th>
                                        <th className="px-2 py-1 text-center text-xs font-medium text-[#707070] uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {currentCustomers.map((customer, index) => (
                                        <tr key={index}>
                                            <td className="px-2 py-1 whitespace-nowrap text-xs text-center font-medium text-[#2F3E46] flex items-center gap-0.5">
                                                <img src={rakesh} alt="Profile" className="w-6 h-6 rounded-full text-center object-cover" />
                                                {customer.name}
                                            </td>
                                            <td className="px-2 py-1 whitespace-nowrap text-xs text-center text-[#2F3E46]">
                                                {customer.location}
                                            </td>
                                            <td className="px-2 py-1  whitespace-nowrap  text-center text-xs text-[#2F3E46]">{customer.orders}</td>
                                            <td className="px-2 py-1 whitespace-nowrap text-xs text-center text-[#2F3E46]">
                                                <div className="flex justify-center gap-2">
                                                    <button className="p-1 rounded hover:bg-gray-100 text-gray-500 outline-1 rounded-sm outline-offset-2 outline-solid" >
                                                        <img src={eyeIcon} alt="View" className="w-3 h-3" />
                                                    </button>
                                                    <button className="p-1 rounded hover:bg-gray-100 text-gray-500 outline-1 rounded-sm outline-offset-2 outline-solid">
                                                        <img src={editIcon} alt="Edit" className="w-3 h-3" />
                                                    </button>
                                                    <button className="p-1 rounded hover:bg-gray-100 text-gray-500 outline-1 rounded-sm outline-offset-2 outline-solid">
                                                        <img src={deleteIcon} alt="Delete" className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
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
                                    className={`px-2 rounded ${currentPage === pageNumber ? 'bg-[#E07A5F] text-white h-4 w-5' : ''}`}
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
            </div>
        </div>
    );
};

export default CustomerPage;















