import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import bg from "../assets/login.png"
import logo from "../assets/RL.png"


const ResetPassword = () => {
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();


    useEffect(() => {
        console.log("Data from previous page:", location.state);
        console.log("Email:", location.state?.email);
        console.log("OTP:", location.state?.otp);
    }, [location]);



    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            // Get email and OTP from the previous page's state.
            const email = location.state?.email;
            const otpFromState = location.state?.otp;

            // Log the values before sending the API request
            console.log("Attempting to reset password with:");
            console.log("Email:", email);
            console.log("OTP:", otpFromState);
            console.log("New Password:", newPassword);

            if (!email || !otpFromState) {
                setError("Email or OTP is missing. Please restart the password reset process.");
                return;
            }

            // Make the API call to reset the password.
            const response = await axios.post('http://localhost:7000/auth/reset-password', {
                email,
                otp: otpFromState, // Using the OTP from state
                newPassword,
                confirmPassword,
            });

            setMessage(response.data.message);

            // Redirect the user to the login page after a successful reset
            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            console.error("API error:", err.response);
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="w-full lg max-w-sm p-6 space-y-4 rounded-xl shadow-2xl bg-white/30 dark:bg-white-800/30 ">
                <div className="flex flex-col items-center justify-center space-y-2">
                    <img src={logo} alt="Logo" className="w-20 h-20" />
                    <div className="text-center">
                        <h2 className="text-md text-white">Reset Password</h2>
                        <p className="text-xs text-gray-300 mt-1">
                            Enter your new password.
                        </p>
                    </div>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="text-xs font-medium text-gray-200 block mb-2">New Password</label>
                        <input
                            type="password"
                            placeholder="New Password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full p-2 text-sm text-black-900 placeholder-black-500 bg-[#FFFFFF33] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-medium text-gray-200 block mb-2">Confirm New Password</label>
                        <input
                            type="password"
                            placeholder="Confirm New Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full p-2 text-sm text-black-900 placeholder-black-500 bg-[#FFFFFF33] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 text-white text-xs font-medium bg-[#E07A5F] rounded-3xl hover:bg-[#D5684C] focus:outline-none focus:ring-2 focus:ring-[#E07A5F] focus:ring-offset-2"
                    >
                        Reset Password
                    </button>
                </form>

                {error && <p className="text-[#E07A5F] text-xs mt-4 text-center">{error}</p>}
                {message && <p className="text-green-300 text-xs mt-4 text-center">{message}</p>}
            </div>
        </div>
    );
};

export default ResetPassword;
