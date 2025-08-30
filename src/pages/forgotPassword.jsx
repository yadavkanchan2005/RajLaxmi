import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import bg from "../assets/login.png"
import logo from "../assets/RL.png"

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
    const navigate = useNavigate();

    const handleCodeChange = (e, index) => {
        const value = e.target.value;
        if (value.length <= 1) {
            const newCode = [...verificationCode];
            newCode[index] = value;
            setVerificationCode(newCode);

            // Auto move focus
            if (value.length === 1 && index < 5) {
                document.getElementById(`code-input-${index + 1}`).focus();
            }
        }
    };

    const handleEmailBlur = async () => {
        if (!email) {
            toast.error("Please enter your email address.", { position: "top-center" });
            return;
        }

        try {
            await axios.post('http://localhost:7000/auth/forgot-password', { email });
            toast.success("A verification code has been sent to your email", { position: "top-center" });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Something went wrong. Please try again.', { position: "top-center" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const code = verificationCode.join('');

        if (code.length < 6) {
            toast.error("Please enter the complete 6-digit verification code.", { position: "top-center" });
            return;
        }

        try {
            await axios.post('http://localhost:7000/auth/verify-code', { email, code });
            toast.success("Verification successful ", { position: "top-center" });

            setTimeout(() => {
                navigate('/reset-password', { state: { email, otp: code } });
            }, 1500);

        } catch (err) {
            toast.error(err.response?.data?.message || 'Invalid or expired verification code. Please try again.', { position: "top-center" });
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="w-full lg max-w-sm p-6 space-y-4 rounded-xl shadow-2xl bg-white/30">
                <div className="flex flex-col items-center py-1 justify-center space-y-2">
                    <img src={logo} alt="Logo" className="w-20 h-20" />
                    <div className="text-center">
                        <h2 className="text-md text-white">Forgot Your Password?</h2>
                        <p className="text-xs text-gray-300 mt-1">
                            Enter your email to get a reset link.
                        </p>
                    </div>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    {/* Step 1: Email Input */}
                    <div>
                        <label className="text-xs font-medium text-gray-200 block mb-3">
                            Enter your email address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={handleEmailBlur}
                            className="w-full p-2 text-sm text-black-900 placeholder-black-500 bg-[#FFFFFF33] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                        />
                    </div>

                    {/* Step 2: Verification Code Inputs */}
                    <div>
                        <label className="text-xs font-medium text-gray-200 block mb-2">
                            Verification Code
                        </label>
                        <div className="flex justify-between space-x-6">
                            {verificationCode.map((digit, index) => (
                                <input
                                    key={index}
                                    id={`code-input-${index}`}
                                    type="text"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleCodeChange(e, index)}
                                    className="w-1/2 p-2 text-center text-gray-900 bg-[#FFFFFF33] rounded-md focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                                />
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 text-white text-xs font-medium bg-[#E07A5F] rounded-3xl hover:bg-[#D5684C] focus:outline-none focus:ring-2 focus:ring-[#E07A5F] focus:ring-offset-2"
                    >
                        Submit
                    </button>
                </form>
            </div>

            {/* Toast Container */}
            <ToastContainer />
        </div>
    );
};

export default ForgotPassword;
