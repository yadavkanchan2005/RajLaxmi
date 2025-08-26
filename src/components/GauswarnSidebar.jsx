import { Link } from "react-router-dom";
import Dashboard from "../../public/Dashboard.png";
import Order from "../../public/order.png";
import Chat from "../assets/chat.png";
import Products from "../assets/products.png";
import Users from "../assets/users.png";
import Phone from "../assets/Phone.png";
import SignOut from "../assets/SignOut.png";

export default function GauswarnSidebar({ open, setOpen }) {
  const menus = [
    { name: "Dashboard", src: Dashboard, link: "/Gauswarn_Dashboard" },
    { name: "Orders", src: Order, link: "/orders2" },
    { name: "Products", src: Products, link: "/products2" },
    { name: "Customer", src: Users, link: "/customers2" },
    { name: "Contact", src: Phone, link: "/contact2" },
    { name: "Feedback", src: Chat, link: "/feedback2" },
    { name: "Logout", src: SignOut, link: "/logout2" },
  ];

  return (
    <div
      className={`
        ${open ? "w-60" : "w-18"} 
        bg-[#FEFBE9] border-r shadow-lg duration-300 
        flex flex-col relative rounded-tr-2xl rounded-br-2xl
      `}
    >
      {/* Logo */}
      <div className="flex justify-center py-4">
        <img src="/logo.png" alt="Logo" className="w-32 h-auto object-contain" />
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="hidden lg:flex absolute -right-3 top-14 
                   bg-white border shadow-md w-6 h-6 items-center 
                   justify-center text-sm rounded-[5px]"
      >
        {open ? "<" : ">"}
      </button>

      {/* Menu */}
      <ul className="flex flex-col gap-2 mt-6">
        {menus.map((menu, i) => (
          <Link to={menu.link} key={i}>
            <li
              className="flex items-center gap-3 px-6 py-2 cursor-pointer 
              hover:bg-[#E07A5F] hover:text-white
              rounded-md text-gray-700 text-sm transition"
            >
              <img src={menu.src} alt={menu.name} className="w-4 h-4" />
              <span className={`${!open && "hidden"} duration-200`}>
                {menu.name}
              </span>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
}
