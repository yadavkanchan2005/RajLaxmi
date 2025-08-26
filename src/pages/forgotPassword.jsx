import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import bg from "../assets/login.png"
import logo from "../assets/RL.png"

const ForgotPassword = () => {
    //Email and verification code 
    const [email, setEmail] = useState('');
    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();


    const handleCodeChange = (e, index) => {
        const value = e.target.value;
        if (value.length <= 1) {
            const newCode = [...verificationCode];
            newCode[index] = value;
            setVerificationCode(newCode);

            // Move automatically
            if (value.length === 1 && index < 5) {
                document.getElementById(`code-input-${index + 1}`).focus();
            }
        }
    };


    const handleEmailBlur = async () => {
        setError('');
        setMessage('');

        if (!email) {
            setError("Please enter your email address.");
            return;
        }

        try {

            await axios.post('http://localhost:7000/auth/forgot-password', { email });
            setMessage('A verification code has been sent to your email.');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        const code = verificationCode.join('');

        // Validate that the code is a complete 6 digits.
        if (code.length < 6) {
            setError("Please enter the complete 6-digit verification code.");
            return;
        }

        try {
            await axios.post('http://localhost:7000/auth/verify-code', { email, code });
            setMessage('Verification successful. Redirecting to the password reset page.');


            navigate('/reset-password', { state: { email, otp: code } });
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid or expired verification code. Please try again.');
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="w-full lg max-w-sm p-6 space-y-4 rounded-xl shadow-2xl bg-white/30 dark:bg-white-800/30 ">
                <div className="flex flex-col items-center py-1 justify-center space-y-2">
                    <img src={logo} alt="Logo" className="w-20 h-20" />
                    <div className="text-center">
                        <h2 className="text-md text-white">Forgot Your Password?</h2>
                        <p className="text-xs text-gray-300 mt-1">
                            Enter your email to get a reset link.                        </p>
                    </div>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    {/* Step 1: Email Input */}
                    <div>
                        <label className="text-xs font-medium text-gray-200 block mb-3 ">Enter your email address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={handleEmailBlur} // New event to send code
                            className="w-full p-2 text-sm text-black-900 placeholder-black-500 bg-[#FFFFFF33] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                        />
                    </div>

                    {/* Step 2: Verification Code Inputs */}
                    <div>
                        <label className="text-xs font-medium text-gray-200 block mb-2">Verification Code</label>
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

                {/* messages and errors */}
                {error && <p className="text-red-300 text-xs mt-4 text-center">{error}</p>}
                {message && <p className="text-green-300 text-xs mt-4 text-center">{message}</p>}
            </div>
        </div>
    );
};

export default ForgotPassword;
