import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import rajlaxmi from '../assets/Swap.png';
import randhir from '../assets/randhir.png';
import Sidebar from '../components/RajlaxmiSidebar';

export default function Contact() {
    const [open, setOpen] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const contacts = [
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
        { name: "Shreyan", email: "ShreyanPatidar08@gmail.com", phone: "7772046105", subject: "Inquiry", message: "More about your latest product" },
    ];

    const contactsPerPage = 10;
    const indexOfLastContact = currentPage * contactsPerPage;
    const indexOfFirstContact = indexOfLastContact - contactsPerPage;
    const currentContacts = contacts.slice(indexOfFirstContact, indexOfLastContact);
    const totalPages = Math.ceil(contacts.length / contactsPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="flex w-full min-h-screen h-full bg-[#FEFBE9]">
    <Sidebar open={open} setOpen={setOpen} />
    <div className="flex-1 p-4 transition-all duration-300 flex flex-col bg-[#FEFBE9]">
                {/* Header Section */}
                <div className="flex flex-col">
                    <div className="flex items-center justify-end gap-2 px-2 py-1 bg-[#FEFBE9] flex-wrap">
                        <Link to='/Gauswarn_Dashboard'
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm">
                            <img src={rajlaxmi} alt="Gauswarn_Dashboard" className="w-4 h-4" />
                            Gauswarn Dashboard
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

                {/* Contact Table */}
                <div className="mt-2 p-3 bg-white rounded-lg shadow-md mb-4">
                    <div className="bg-[#C5EBAA] rounded-t-lg -mx-3 -mt-3 px-3 py-2">
                        <h2 className="text-sm font-semibold text-gray-800">Contact</h2>
                    </div>
                    <div className="overflow-x-auto mt-3">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-1 py-1 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="p-1 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th className="p-1 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                                    <th className="p-1 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                                    <th className="p-1 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {currentContacts.map((contact, index) => (
                                    <tr key={index}>
                                        <td className="p-1 py-2 whitespace-nowrap text-xs text-center text-[#2F3E46]">{contact.name}</td>
                                        <td className="p-1 py-2 whitespace-nowrap text-xs text-center text-[#2F3E46]">{contact.email}</td>
                                        <td className="p-1 py-2 whitespace-nowrap text-xs text-center text-[#2F3E46]">{contact.phone}</td>
                                        <td className="p-1 py-2 whitespace-nowrap text-xs text-center text-[#2F3E46]">{contact.subject}</td>
                                        <td className="p-1 py-2 whitespace-nowrap text-xs text-center text-[#2F3E46]">{contact.message}</td>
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
    );
}
