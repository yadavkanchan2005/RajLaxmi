import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import rajlaxmi from '../../assets/Swap.png';
import randhir from '../../assets/randhir.png';
import Sidebar from '../../components/GauswarnSidebar';
import back from '../../assets/ArrowLeft.png'



export default function AddCustomer() {
    const [open, setOpen] = useState(true);

    return (
        <div className="flex w-full h-screen">
            <Sidebar open={open} setOpen={setOpen} />
            <div className="flex-1 p-6 overflow-y-auto scrollbar-hidden bg-[#FEFBE9]">
                {/* Header Section */}
                <div className="flex flex-col">
                    <div className="flex items-center justify-end gap-2 px-2 py-1 bg-[#FEFBE9] flex-wrap">
                        <Link
                            to='/Rajlaxmi_Dashboard'
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs"
                        >
                            <img src={rajlaxmi} alt="Gauswarn Dashboard" className="w-3 h-3" />
                            <span className="hidden sm:inline">Rajlaxmi Dashboard</span>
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
                {/* Customers Information Form */}
                <div className="flex items-center mb-6 pl-4">
                    <Link to="/Customer" className="flex items-center text- gap-2 hover:text-[#3a2222] transition-colors duration-200 text-sm">
                        <img src={back} alt="back" className="w-4 h-4" />
                        Back
                    </Link>
                </div>
                <div className="mt-2 p-3 bg-white rounded-lg shadow-md mb-4">
                    <div className="bg-[#C5EBAA] rounded-t-lg -mx-3 -mt-3 px-3 py-2 flex items-center gap-2">
                        <h2 className="text-sm font-semibold text-gray-800 ml-2">Customers Information</h2>
                    </div>

                    <div className="bg-white p-3 pt-4 rounded-b-lg">
                        <h3 className="text-sm font-semibold text-[#2F3E46] mb-3">Basic Information</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">First Name</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">Last Name</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">Email</label>
                                <input type="email" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">Phone Number</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                        </div>

                        {/* Customers Address Section */}
                        <h3 className="text-sm font-semibold text-[#2F3E46] mb-3 mt-6">Customers Address</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">Address</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">Apartment</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">City</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>

                            <div className="flex justify-end gap-5">
                                <div>
                                    <label className="block text-xs text-[#2F3E46] mb-1">Country</label>
                                    <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-12 py-2 text-xs" />
                                </div>
                                <div>
                                    <label className="block text-xs text-[#2F3E46] mb-1">Code</label>
                                    <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-12 py-2 text-xs" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs text-[#2F3E46] mb-1">Phone No.</label>
                                <input type="text" className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs" />
                            </div>
                        </div>

                        {/* Customers Notes  */}
                        <h3 className="text-xs font-semibold text-[#2F3E46] mt-6 mb-2">Customers Notes</h3>
                        <div>
                            <label className="block text-xs text-[#2F3E46] mb-1">Notes</label>
                            <textarea className="w-full border border-[#E5E7EB] rounded-md px-3 py-2 text-xs h-24 resize-none"></textarea>
                        </div>

                        {/*  Buttons */}
                        <div className="mt-6 flex justify-end gap-3">
                            <button className="px-4 py-2 rounded-md border border-[#E07A5F] text-[#4B2E2E] hover:bg-[#F2F4F8] text-sm transition-colors duration-200 h-10 w-25">
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-md bg-[#E07A5F] text-white hover:bg-[#E07A5F] text-sm transition-colors duration-200 h-10 w-25"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

