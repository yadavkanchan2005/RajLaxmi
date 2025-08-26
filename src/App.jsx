import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Gauswarn_Dashboard from './pages/Gauswarn/Gauswarn_Dashboard';
import Rajlaxmi_Dashboard from "./pages/Rajlaxmi_Dashboard";
import OrderHistory from "./pages/OrderHistory";
import Products from "./pages/Products";
import ForgotPassword from "./pages/forgotPassword";
import ResetPassword from "./pages/resetPassword";
import AddProducts from "./pages/AddProducts";
import Customer from "./pages/CustomerPage";
import AddCustomer from "./pages/AddCustomer";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/Gauswarn_Dashboard" element={<Gauswarn_Dashboard />}>
        </Route>

        <Route path="/Rajlaxmi_Dashboard" element={<Rajlaxmi_Dashboard />}>  </Route>
        <Route path="/" element={<Login />}></Route>
        <Route path="/forgot-password" element={<ForgotPassword />}></Route>
        <Route path="/reset-password" element={<ResetPassword />}></Route>
        <Route path="/order" element={<OrderHistory />}></Route>
        <Route path="/products" element={<Products />}></Route>
        <Route path="/add-products" element={<AddProducts />}></Route>
        <Route path="/customers" element={<Customer />}></Route>
        <Route path="/add-customers" element={<AddCustomer />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/feedback" element={<Feedback />}></Route>
      </Routes>
    </Router>
  );
}

export default App;
