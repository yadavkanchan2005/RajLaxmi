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
import Products_Gauswarn from './pages/Gauswarn/productpage'
import OrdersHistory_Gauswarn from "./pages/Gauswarn/orderHistoryPage";
import Feedback_Gauswarn from "./pages/Gauswarn/feedbackPage";
import Contact_Gauswarn from "./pages/Gauswarn/contactPage";
import Customer_Gauswarn from "./pages/Gauswarn/CustomerPage";
import AddCustomer_Gauswarn from "./pages/Gauswarn/AddCustomer";
import AddProductPage_Gauswarn from "./pages/Gauswarn/AddProductPage";

function App() {
  return (
    <Router>
      <Routes>


        <Route path="/" element={<Login />}></Route>
        <Route path="/forgot-password" element={<ForgotPassword />}></Route>
        <Route path="/reset-password" element={<ResetPassword />}></Route>

        {/* Gauswarn Raute  */}

        <Route path="/Gauswarn_Dashboard" element={<Gauswarn_Dashboard />}>  </Route>
        <Route path="/product" element={<Products_Gauswarn />}>  </Route>
        <Route path="/orders" element={<OrdersHistory_Gauswarn />}>  </Route>
        <Route path="/feedbacks" element={<Feedback_Gauswarn />}>  </Route>
        <Route path="/contacts" element={<Contact_Gauswarn />}>  </Route>
        <Route path="/Customer" element={<Customer_Gauswarn />}>  </Route>
        <Route path="/add-customer" element={<AddCustomer_Gauswarn />}>  </Route>
        <Route path="/add-Product" element={<AddProductPage_Gauswarn />}>  </Route>



        {/* Rajlaxmi Route */}
        
        <Route path="/Rajlaxmi_Dashboard" element={<Rajlaxmi_Dashboard />}>  </Route>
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
