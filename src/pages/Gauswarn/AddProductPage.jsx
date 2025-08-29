import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/GauswarnSidebar';
import back from '../../assets/ArrowLeft.png'
import rajlaxmiLogo from '../../assets/Swap.png';
import randhirProfile from '../../assets/randhir.png';

const AddProductPage = () => {
    const [open, setOpen] = useState(true);

    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [discountPrice, setDiscountPrice] = useState('');
    const [tax, setTax] = useState('');
    const [productWeight, setProductWeight] = useState('');
    const [dimensions, setDimensions] = useState('');
    const [freeShipping, setFreeShipping] = useState('');
    const [productCategories, setProductCategories] = useState([]);
    const [productImage, setProductImage] = useState(null);
    const [message, setMessage] = useState(null);

    // Categories list for checkboxes
    const categoriesList = ['Ghee', 'Oil', 'Rice & Wheat', 'Spices & Flours', 'Pulses & Grains'];

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form Submitted:", {
            productName,
            productPrice,
            discountPrice,
            tax,
            productWeight,
            dimensions,
            freeShipping,
            productCategories,
            productImage: productImage ? productImage.name : null
        });

        // Show a success message to the user
        setMessage({ type: 'success', text: 'Product added successfully!' });
        setProductName('');
        setProductPrice('');
        setDiscountPrice('');
        setTax('');
        setProductWeight('');
        setDimensions('');
        setFreeShipping(false);
        setProductCategories([]);
        setProductImage(null);

        setTimeout(() => setMessage(null), 3000);
    };

    // Handle checkbox change
    const handleCategoryChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setProductCategories([...productCategories, value]);
        } else {
            setProductCategories(productCategories.filter(cat => cat !== value));
        }
    };
    // upload images
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProductImage(file);
        }
    };

    return (
        <div className="flex w-full h-screen">
            <Sidebar open={open} setOpen={setOpen} />
            <div className="flex-1 p-6 overflow-y-auto scrollbar-hidden bg-[#FEFBE9]">
                {/* Header Section */}
                <div className="flex flex-col">
                    <div className="flex items-center justify-end gap-2 px-2 bg-[#FEFBE9] flex-wrap">
                        <Link to='/Rajlaxmi_Dashboard'
                            className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm">
                            <img src={rajlaxmiLogo} alt="Gauswarn_Dashboard" className="w-4 h-4" />
                            Rajlaxmi Dashboard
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
                </div>

                {/* Add Product Content */}
                <div className="flex items-center mb-6 pl-4">
                    <Link to="/product" className="flex items-center text- gap-2 hover:text-[#3a2222] transition-colors duration-200 text-sm">
                        <img src={back} alt="back" className="w-4 h-4" />
                        Back
                    </Link>
                </div>
                <div className="mt-2 p-3 bg-white rounded-lg shadow-md mb-4">
                    <div className="bg-[#C5EBAA] rounded-t-lg -mx-3 -mt-3 px-6 py-2 flex items-center gap-2">
                        <h2 className="text-sm font-semibold text-gray-800 ml-2">Product</h2>
                    </div>

                    {message && (
                        <div className={`p-3 rounded-md mb-4 text-center ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* Product Name */}
                            <div className="col-span-1 lg:col-span-2">
                                <label className="block text-sm mt-5 font-medium text-[#2F3E46]">Product Name</label>
                                <input
                                    type="text"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={productName}
                                    onChange={(e) => setProductName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Product Categories */}
                            <div className="col-span-1 md:col-span-2 lg:col-span-1 row-span-2">
                                <label className="block text-sm font-medium mt-5 text-[#2F3E46]">Product Categories</label>
                                <div className="mt-1 py-6 px-4 border border-[#E5E7EB] space-y-1 rounded-md">
                                    {categoriesList.map(category => (
                                        <label key={category} className="flex items-center py-1 text-xs text-[#2F3E46]">
                                            <input
                                                type="checkbox"
                                                className="rows-5 rounded-md border-[#EBEBEB] text-[#2F3E46] focus:ring-[#E07A5F]"
                                                value={category}
                                                checked={productCategories.includes(category)}
                                                onChange={handleCategoryChange}
                                            />
                                            <span className="ml-2">{category}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Product Image Upload */}
                            <div className="col-span-1 lg:col-span-2">
                                <label className="block text-sm font-medium text-[#2F3E46]">Product Image</label>
                                <div className="flex flex-col items-center justify-center mt-3 border border-[#E5E7EB] rounded-md py-6 w-full">
                                    <label htmlFor="file-upload" className="relative cursor-pointer text-sm outline-1 outline-offset-6 rounded-sm outline-[#E5E7EB]">
                                        <span>Add Files</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                                    </label>
                                    <p className="text-sm text-[#2F3E46] mt-4">or drag and drop files</p>
                                    {productImage && <p className="text-xs text-gray-500 mt-1">{productImage.name}</p>}
                                </div>
                            </div>

                            {/* Other Input Fields */}
                            <div>
                                <label className="block text-sm font-medium text-[#2F3E46]">Product Price (₹)</label>
                                <input
                                    type="number"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={productPrice}
                                    onChange={(e) => setProductPrice(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600">Discount Price (₹)</label>
                                <input
                                    type="number"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={discountPrice}
                                    onChange={(e) => setDiscountPrice(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600">Tax (%)</label>
                                <input
                                    type="number"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={tax}
                                    onChange={(e) => setTax(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600">Product Weight</label>
                                <input
                                    type="text"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={productWeight}
                                    onChange={(e) => setProductWeight(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600">Dimensions</label>
                                <input
                                    type="text"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={dimensions}
                                    onChange={(e) => setDimensions(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600">Free Shipping?</label>
                                <input
                                    type="text"
                                    className="mt-1 px-2 py-1 block w-full rounded-md border border-[#E5E7EB] shadow-sm focus:border-[#E07A5F] focus:ring focus:ring-[#E07A5F] focus:ring-opacity-50 text-sm"
                                    value={freeShipping}
                                    onChange={(e) => setFreeShipping(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="button"
                                onClick={() => {
                                    setProductName('');
                                    setProductPrice('');
                                    setDiscountPrice('');
                                    setTax('');
                                    setProductWeight('');
                                    setDimensions('');
                                    setFreeShipping(false);
                                    setProductCategories([]);
                                    setProductImage(null);
                                }}
                                className="px-4 py-2 rounded-md border border-[#E07A5F] text-[#4B2E2E] hover:bg-[#F2F4F8] text-sm transition-colors duration-200 h-10 w-25"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-md bg-[#E07A5F] text-white hover:bg-[#E07A5F] text-sm transition-colors duration-200 h-10 w-25"
                            >
                                Save
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddProductPage;