import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaUserPlus, FaUser } from "react-icons/fa";

const BottomNav = () => {
  const navItems = [
    { to: "/", label: "Home", icon: <FaHome size={20} /> },
    { to: "/register", label: "Daftar", icon: <FaUserPlus size={20} /> },
    { to: "/profile", label: "Profil", icon: <FaUser size={20} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg flex justify-around py-2 z-50">
      {navItems.map((item, idx) => (
        <NavLink
          key={idx}
          to={item.to}
          end
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? "text-green-600 font-semibold" : "text-gray-500"
            }`
          }
        >
          {item.icon}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default BottomNav;
