import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import bg from "../assets/login.png";
import logo from "../assets/RL.png";

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post('http://localhost:7000/auth/login', { email, password });
            const { token, dashboard } = response.data;
            localStorage.setItem('token', token);

            toast.success("Login Successful ", { position: "top-center" });

            setTimeout(() => {
                if (dashboard === 'admin1_dashboard') {
                    navigate('/Rajlaxmi_Dashboard');
                } else if (dashboard === 'admin2_dashboard') {
                    navigate('/Gauswarn-Dashboard');
                } else {
                    toast.error("Unauthorized access ", { position: "top-center" });
                }
            }, 1000);

        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed. Please try again.', {
                position: "top-center"
            });
        }
    };

    return (
        <div
            className="flex items-center justify-center min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${bg})` }}
        >
            <div className="w-full lg max-w-sm p-6 space-y-4 rounded-xl shadow-2xl bg-white/30">

                <div className="flex flex-col items-center justify-center space-y-2">
                    <img src={logo} alt="Logo" className="w-15 h-15" />
                    <div className="text-center">
                        <h2 className="text-md text-white">Admin Login</h2>
                        <p className="text-xs text-gray-300 mt-1">
                            Access your dashboard by logging into your admin account.
                        </p>
                    </div>
                </div>

                <form className="space-y-1" onSubmit={handleLogin}>
                    <div>
                        <label className="text-xs py-2 text-white block mb-0">Email Address</label>
                        <input
                            type="email"
                            placeholder="Raj Patel"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2 text-sm text-black-900 placeholder-black-500 bg-[#FFFFFF33] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                        />
                    </div>

                    <div>
                        <label className="text-xs py-1 text-white block mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-2 text-sm text-gray-900 bg-[#FFFFFF33] rounded-sm focus:outline-none focus:ring-1 focus:ring-[#E07A5F]"
                        />
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-3 w-3 text-[#E07A5F] focus:ring-1 rounded border border-[#E07A5F]"
                            />
                            <label htmlFor="remember-me" className="ml-2 py-2 pt-2 text-[#E07A5F]">
                                Remember me
                            </label>
                        </div>
                        <Link to="/forgot-password" className="text-[#E07A5F] hover:underline">
                            Forgot Password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 text-white text-xs font-medium bg-[#E07A5F] rounded-3xl hover:bg-[#D5684C] focus:outline-none focus:ring-2 focus:ring-[#E07A5F] focus:ring-offset-2"
                    >
                        Login
                    </button>
                </form>
            </div>

            {/* Toast Container */}
            <ToastContainer />
        </div>
    );
};

export default LoginScreen;
