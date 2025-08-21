import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaUserPlus, FaUser } from "react-icons/fa";

const BottomNav = () => {
  const navItems = [
    { to: "/", label: "Home", icon: <FaHome size={22} /> },
    { to: "/register", label: "Daftar", icon: <FaUserPlus size={22} /> },
    { to: "/profile", label: "Profil", icon: <FaUser size={22} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg flex justify-around py-2 z-50">
      {navItems.map((item, idx) => (
        <NavLink
          key={idx}
          to={item.to}
          end
          className={({ isActive }) =>
            `flex flex-col items-center text-xs transition-all duration-300 ${
              isActive
                ? "text-green-600 scale-110 font-semibold"
                : "text-gray-500 hover:text-green-500"
            }`
          }
        >
          <div
            className={({ isActive }) =>
              `p-2 rounded-full ${
                isActive ? "bg-green-100 shadow-md" : ""
              }`
            }
          >
            {item.icon}
          </div>
          <span className="mt-1">{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default BottomNav;
