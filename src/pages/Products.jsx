import React, { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/RajlaxmiSidebar";
import rajlaxmi from "../assets/Swap.png";
import randhir from "../assets/randhir.png";
import eyeIcon from "../assets/Eye.png";
import editIcon from "../assets/edit.png";
import deleteIcon from "../assets/Trash.png";
import plusIcon from "../assets/Plus.png";
import Hing from "../assets/Hing.jpg";

export default function Products() {
    const [open, setOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [filterCategory, setFilterCategory] = useState("All");

    const productsPerPage = 10;

    const allProducts = [
        { id: 1, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 2, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 3, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 4, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 5, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 6, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 7, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 8, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 9, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
        { id: 10, name: "Hing Powder", price: 1200, stock: "Out of Stock", category: "Spices" },
        { id: 11, name: "Turmeric Powder", price: 500, stock: 120, category: "Spices" },
        { id: 12, name: "Flour", price: 50, stock: 200, category: "Grain" },
        { id: 13, name: "Hing Powder", price: 1200, stock: 74, category: "Spices" },
    ];

    const filteredProducts = allProducts.filter((p) => {
        const q = searchTerm.toLowerCase();
        const matchSearch =
            p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
        const matchFilter = filterCategory === "All" || p.category === filterCategory;
        return matchSearch && matchFilter;
    });

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const paginate = (n) => setCurrentPage(n);

    return (
        <div className="flex w-full min-h-screen bg-[#FEFBE9]">
            <Sidebar open={open} setOpen={setOpen} />

            {/* Main Content */}
            <main className="flex-1 min-w-0 p-4 md:p-6 overflow-y-auto">
                {/* Header */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-end gap-2 flex-wrap">
                        <Link
                            to="/Gauswarn_Dashboard"
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm"
                        >
                            <img src={rajlaxmi} alt="Gauswarn_Dashboard" className="w-4 h-4" />
                            Gauswarn Dashboard
                        </Link>
                        <div className="flex items-center gap-2">
                            <img src={randhir} alt="Admin" className="w-6 h-6 rounded-full object-cover" />
                            <span className="font-medium text-xs hidden sm:inline">Randhir Kumar</span>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-2 rounded-md text-xs">
                            <img src={plusIcon} alt="Add" className="w-3 h-3" />
                            <span className="hidden sm:inline">Add customer</span>
                        </button>
                    </div>
                </div>

                {/* Card */}
                <section className="mt-3 bg-white rounded-lg shadow-md">
                    <div className="bg-[#C5EBAA] rounded-t-lg px-3 py-2">
                        <h2 className="text-sm font-semibold text-gray-800">Products</h2>
                    </div>

                    <div className="p-3">
                        {/* Filters */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-3">
                            <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-2">
                                <select
                                    className="border border-[#E5E7EB] rounded-md px-2 py-1 text-gray-700 text-xs w-full sm:w-auto"
                                    value={filterCategory}
                                    onChange={(e) => {
                                        setFilterCategory(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                >
                                    <option value="All">Filter</option>
                                    <option value="Spices">Spices</option>
                                    <option value="Grain">Grain</option>
                                </select>

                                <div className="relative w-full sm:w-80">
                                    <input
                                        type="text"
                                        placeholder="Search By Product Name, Category"
                                        className="border border-[#E5E7EB] rounded-md pl-7 pr-2 py-1 w-full text-xs"
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto rounded-md">
                            <table className="min-w-[760px] md:min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-2 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                                            <input type="checkbox" className="h-3 w-3 accent-[#E07A5F]" />
                                        </th>
                                        <th className="p-2 text-left text-xs font-medium text-[#707070] uppercase tracking-wider">
                                            Product Name
                                        </th>
                                        <th className="p-2 text-left text-xs font-medium text-[#707070] uppercase tracking-wider">
                                            Price
                                        </th>
                                        <th className="p-2 text-left text-xs font-medium text-[#707070] uppercase tracking-wider">
                                            Stock
                                        </th>
                                        <th className="p-2 text-left text-xs font-medium text-[#707070] uppercase tracking-wider">
                                            Category
                                        </th>
                                        <th className="p-2 text-center text-xs font-medium text-[#707070] uppercase tracking-wider">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="bg-white divide-y divide-gray-200">
                                    {currentProducts.map((product, i) => (
                                        <tr key={i} className="hover:bg-gray-50">
                                            <td className="p-2 text-center">
                                                <input type="checkbox" className="h-3 w-3 accent-[#E07A5F]" />
                                            </td>
                                            <td className="p-2 whitespace-nowrap text-xs font-medium text-[#2F3E46] flex items-center gap-2">
                                                <img src={Hing} alt="Product" className="w-6 h-6 rounded object-cover" />
                                                {product.name}
                                            </td>
                                            <td className="p-2 whitespace-nowrap text-xs text-[#2F3E46]">₹ {product.price}</td>
                                            <td className="p-2 whitespace-nowrap text-xs text-[#2F3E46]">
                                                {typeof product.stock === "number" ? `${product.stock} Item Left` : product.stock}
                                            </td>
                                            <td className="p-2 whitespace-nowrap text-xs text-[#2F3E46]">{product.category}</td>
                                            <td className="p-2 whitespace-nowrap text-xs">
                                                <div className="flex justify-center gap-3">
                                                    <button className="p-1 rounded hover:bg-gray-100 text-gray-500 outline-1 rounded-sm outline-offset-3 outline-solid" >
                                                        <img src={eyeIcon} alt="View" className="w-4 h-4" />
                                                    </button>
                                                    <button className="p-1 rounded hover:bg-gray-100 text-gray-500 outline-1 rounded-sm outline-offset-3 outline-solid">
                                                        <img src={editIcon} alt="Edit" className="w-4 h-4" />
                                                    </button>
                                                    <button className="p-1 rounded hover:bg-gray-100 text-gray-500 outline-1 rounded-sm outline-offset-3 outline-solid">
                                                        <img src={deleteIcon} alt="Delete" className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="mt-3 flex items-center gap-2 text-xs">
                            <button
                                className={`px-2 py-1 rounded-md ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                                onClick={() => setCurrentPage(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                &larr;
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                                <button
                                    key={n}
                                    onClick={() => paginate(n)}
                                    className={`px-2 rounded ${currentPage === n ? "bg-[#E07A5F] text-white h-5 w-6" : ""}`}
                                >
                                    {n}
                                </button>
                            ))}

                            <button
                                className={`px-2 py-1 rounded-md ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                                    }`}
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                &rarr;
                            </button>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
