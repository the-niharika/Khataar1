import React, { useState } from "react";
import logo from "../assets/logo-transparent.png";

import {
  FaStore,
  FaThLarge,
  FaFileInvoice,
  FaHeart,
  FaShoppingBag,
  FaComments,
  FaBullhorn,
  FaQuestionCircle,
  FaCog,
} from "react-icons/fa";

const Sidebar = ({ darkMode }) => {
  const [activeItem, setActiveItem] = useState("Market");

  const menuItems = [
    { icon: <FaStore />, label: "Market" },
    { icon: <FaThLarge />, label: "Categories" },
    { icon: <FaFileInvoice />, label: "Order" },
    { icon: <FaHeart />, label: "Favorite" },
    { icon: <FaShoppingBag />, label: "Cart" },
    { icon: <FaComments />, label: "Message" },
    { icon: <FaBullhorn />, label: "Feedback" },
    { icon: <FaQuestionCircle />, label: "Help" },
    { icon: <FaCog />, label: "Settings" },
  ];

  return (
    <div className={`sidebar-wrapper ${darkMode ? "dark-sidebar" : ""}`}>
      <div className="sidebar-logo">
        <img src={logo} alt="Astrolite Logo" className="sidebar-logo-img" />
      </div>
      <div className="sidebar">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li
              key={item.label}
              className={activeItem === item.label ? "active" : ""}
              onClick={() => setActiveItem(item.label)}
            >
              {item.icon}
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
