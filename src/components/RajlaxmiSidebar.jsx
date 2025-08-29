// import { Link } from "react-router-dom";
// import Dashboard from "../../public/Dashboard.png";
// import Order from "../../public/order.png";
// import Chat from "../assets/chat.png";
// import Products from "../assets/products.png";
// import Users from "../assets/users.png";
// import Phone from "../assets/Phone.png";
// import SignOut from "../assets/SignOut.png";
// import rl from "../assets/RL.png"

// export default function Rajlaxmi({ open, setOpen }) {
//     const menus = [
//         { name: "Dashboard", src: Dashboard, link: "/Rajlaxmi_Dashboard" },
//         { name: "Orders", src: Order, link: "/order" },
//         { name: "Products", src: Products, link: "/products" },
//         { name: "Customer", src: Users, link: "/customers" },
//         { name: "Contact", src: Phone, link: "/contact" },
//         { name: "Feedback", src: Chat, link: "/feedback" },
//         { name: "Logout", src: SignOut, link: "/logout" },
//     ];

//     return (
//         <div
//             className={`
//     ${open ? "w-60" : "w-18"} 
//         bg-[#FEFBE9] border-r shadow-lg duration-300 
//         flex flex-col relative rounded-tr-2xl rounded-br-2xl
//       `}
//  >

//             <div className="flex justify-center py-4">
//                 <img src={rl} alt="Logo" className="w-20 h-auto object-contain" />
//             </div>

//             <button
//                 onClick={() => setOpen(!open)}
//                 className="hidden lg:flex absolute -right-3 top-14 bg-white border shadow-md w-6 h-6 items-center justify-center text-sm rounded-[5px]"
//             >
//                 {open ? "<" : ">"}
//             </button>


//             <ul className="flex flex-col gap-2 mt-6">
//                 {menus.map((menu, i) => (
//                     <Link to={menu.link} key={i}>
//                         <li
//                             className="flex items-center gap-3 px-6 py-2 cursor-pointer 
//               hover:bg-[#E07A5F] hover:text-white
//               rounded-md text-gray-700 text-sm transition">
//                             <img src={menu.src} alt={menu.name} className="w-5 h-5" />
//                             <span className={`${!open && "hidden"} duration-200`}>
//                                 {menu.name}
//                             </span>
//                         </li>
//                     </Link>
//                 ))}
//             </ul>
//         </div>
//     );
// }




import { Link } from "react-router-dom";
import { useState } from "react";
import Dashboard from "../../public/Dashboard.png";
import Order from "../../public/order.png";
import Chat from "../assets/chat.png";
import Products from "../assets/products.png";
import Users from "../assets/users.png";
import Phone from "../assets/Phone.png";
import SignOut from "../assets/SignOut.png";
import rl from "../assets/RL.png";

export default function Rajlaxmi() {
    const [open, setOpen] = useState(false);

    const menus = [
        { name: "Dashboard", src: Dashboard, link: "/Rajlaxmi_Dashboard" },
        { name: "Orders", src: Order, link: "/order" },
        { name: "Products", src: Products, link: "/products" },
        { name: "Customer", src: Users, link: "/customers" },
        { name: "Contact", src: Phone, link: "/contact" },
        { name: "Feedback", src: Chat, link: "/feedback" },
        { name: "Logout", src: SignOut, link: "/logout" },
    ];

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-50 bg-[#E07A5F] text-white p-2 rounded-md shadow-md"
            >
                ☰
            </button>

            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
                ></div>
            )}

            <div
                className={`
          fixed top-0 left-0 min-h-screen z-50
          ${open ? "translate-x-0 w-60" : "-translate-x-full w-0"}
          lg:translate-x-0 lg:static 
          ${open ? "lg:w-60" : "lg:w-20"}
          bg-[#FEFBE9] border-r shadow-lg duration-300
          flex flex-col relative rounded-tr-2xl rounded-br-2xl
        `}
            >
                <div className="flex justify-center py-4">
                    <img src={rl} alt="Logo" className="w-20 h-auto object-contain" />
                </div>

                <button
                    onClick={() => setOpen(false)}
                    className="lg:hidden absolute top-4 right-4 bg-white border shadow-md w-8 h-8 flex items-center justify-center text-lg rounded-md"
                >
                    ✕
                </button>

                <button
                    onClick={() => setOpen(!open)}
                    className="hidden lg:flex absolute -right-3 top-14 bg-white border shadow-md w-6 h-6 items-center justify-center text-sm rounded-[5px]"
                >
                    {open ? "<" : ">"}
                </button>

                <ul className="flex flex-col gap-2 mt-6">
                    {menus.map((menu, i) => (
                        <Link to={menu.link} key={i} onClick={() => setOpen(false)}>
                            <li
                                className="flex items-center gap-3 px-6 py-1 cursor-pointer 
                                hover:bg-[#E07A5F] hover:text-white
                                 rounded-md text-gray-700 text-xs lg:text-sm  transition"
                            >
                                <img src={menu.src} alt={menu.name} className="w-4 h-4" />
                                <span className={`duration-200 whitespace-nowrap ${open ? "" : "hidden"}`}>{menu.name}</span>
                            </li>
                        </Link>
                    ))}
                </ul>
            </div>
        </>
    );
}