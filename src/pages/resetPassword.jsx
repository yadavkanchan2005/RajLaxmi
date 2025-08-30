import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import bg from "../assets/login.png";
import logo from "../assets/RL.png";

const ResetPassword = () => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        console.log("Data from previous page:", location.state);
        console.log("Email:", location.state?.email);
        console.log("OTP:", location.state?.otp);
    }, [location]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newPassword.length < 6) {
            toast.error("Password must be at least 6 characters long.", { position: "top-center" });
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match.", { position: "top-center" });
            return;
        }

        try {
            const email = location.state?.email;
            const otpFromState = location.state?.otp;

            if (!email || !otpFromState) {
                toast.error("Email or OTP is missing. Please restart the password reset process.", { position: "top-center" });
                return;
            }

            const response = await axios.post('http://localhost:7000/auth/reset-password', {
                email,
                otp: otpFromState,
                newPassword,
                confirmPassword,
            });

            toast.success(response.data.message || "Password reset successful ", { position: "top-center" });

            // Redirect to login after success
            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            console.error("API error:", err.response);
            toast.error(err.response?.data?.message || 'Something went wrong. Please try again.', { position: "top-center" });
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="w-full lg max-w-sm p-6 space-y-4 rounded-xl shadow-2xl bg-white/30">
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
            </div>

            {/* Toast container */}
            <ToastContainer />
        </div>
    );
};

export default ResetPassword;
