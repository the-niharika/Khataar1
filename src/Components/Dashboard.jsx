import React, { useState } from "react";
import vegetablesImg from "../assets/vegetables.png";
import fashionImg from "../assets/fashion.png";
import mobileImg from "../assets/mobile.png";
import computersImg from "../assets/computers.png";
import officeImg from "../assets/office.png";

import pietoday from "../assets/pietoday.png";
import pieweek from "../assets/pieweek.png";
import piemonth from "../assets/piemonth.png";

import cabbageImg from "../assets/cabbage.png";
import broccoliImg from "../assets/broccoli.png";
import celeryImg from "../assets/celery.png";
import kaleImg from "../assets/kale.png";

import whatsappImg from "../assets/whatsapp.png";
import gmailImg from "../assets/gmail.png";

import vegetablesIcon from "../assets/vegetables.png";
import dairyIcon from "../assets/dairy.png";
import fishIcon from "../assets/fish.png";
import fruitIcon from "../assets/fruit.png";
import meatIcon from "../assets/meat.png";

const Dashboard = ({ darkMode, toggleDarkMode, toggleSidebar }) => {
  const [liked, setLiked] = useState({});
  const [cart, setCart] = useState({});

  const toggleLike = (name) => {
    setLiked((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const addToCart = (name) => {
    setCart((prev) => ({ ...prev, [name]: 1 }));
  };

  const incrementCart = (name) => {
    setCart((prev) => ({ ...prev, [name]: prev[name] + 1 }));
  };

  const decrementCart = (name) => {
    setCart((prev) => ({ ...prev, [name]: Math.max(1, prev[name] - 1) }));
  };
  
  
  return (
    <div className={`dashboard-container ${darkMode ? "dark-mode" : ""}`}>
      {/* === Topbar === */}
      <div className="topbar">
        <div className="top-left">
          {/* 👇 Hook up toggleSidebar here */}
          <button className="hamburger" onClick={toggleSidebar}>☰</button>
          <button className="buy-btn" style={{ backgroundColor: "yellow", color: "black" }}>
            BUY
          </button>
          <button className="sell-btn" style={{ backgroundColor: "skyblue", color: "white" }}>
            SELL
          </button>
        </div>

        <div className="top-center">
          <div className="center-icon-group">
            <img src={whatsappImg} alt="WhatsApp" className="top-icon-img" />
            <img src={gmailImg} alt="Mail" className="top-icon-img" />
          </div>
        </div>

        <div className="top-right">
          <div className="search-container">
            <input type="text" placeholder="Search products, orders, categories" />
            <span className="search-icon">🔍</span>
          </div>
          <span className="emoji-icon">🔔</span>
          <button className="mode-toggle-btn" onClick={toggleDarkMode}>
            {darkMode ? "🌞" : "🌙"}
          </button>
          <div className="user-pill">
            <span className="user-initial">N</span>
            <span className="username">Niharika</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* === Main Center === */}
        <div className="main-content">
          {/* === Banner === */}
          <div className="banner">
            <div className="banner-text">
              <h3>Get special discounts up to 45%</h3>
              <p>Enjoy our vegetables at a discount price</p>
            </div>
            <div className="banner-right">
              <img src={vegetablesImg} alt="Discount" />
              <button className="green-btn" style={{ backgroundColor: "white", color: "green" }}>
                Use Now
              </button>
            </div>
          </div>

          {/* === Popular Categories === */}
          <div className="section">
            <div className="section-header">
              <h4 className="section-title">Popular Categories</h4>
              <button className="green-btn">View All</button>
            </div>
            <div className="popular-categories">
              {[vegetablesImg, fashionImg, mobileImg, officeImg, computersImg].map((img, index) => (
                <div className="circle" key={index}>
                  <img src={img} alt="category" />
                  <p>{["Vegetables", "Fashion", "Mobiles", "Office", "Computers"][index]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* === Categories and Stock === */}
          <div className="section">
            <div className="section-header">
              <h4 className="section-title">Categories and Stock</h4>
              <button className="green-btn">🔽 Filter</button>
            </div>
            <div className="category-stock">
              {[vegetablesIcon, dairyIcon, fishIcon, fruitIcon, meatIcon].map((icon, idx) => (
                <div className="stock-card" key={idx}>
                  <img src={icon} alt="stock" className="stock-icon" />
                  <p>{["Vegetables", "Dairy", "Fish", "Fruits", "Meat"][idx]}</p>
                  <span>{["1,890", "2,048", "648", "500", "236"][idx]} stock</span>
                </div>
              ))}
            </div>
          </div>

          {/* === Popular Product === */}
<div className="section">
  <div className="section-header">
    <h4 className="section-title">Popular Product</h4>
    <button className="green-btn">See All</button>
  </div>
  <div className="product-grid">
    {[{ name: "Cabbage", img: cabbageImg, price: "$10.00" }, { name: "Kale Vegetables", img: kaleImg, price: "$8.00" }, { name: "Broccoli", img: broccoliImg, price: "$6.00" }, { name: "Celery", img: celeryImg, price: "$4.00" }].map((product) => (
      <div className="product-card" key={product.name} style={{ position: "relative" }}>
        <button
          className={`love-icon ${liked[product.name] ? "clicked" : ""}`}
          onClick={() => toggleLike(product.name)}
        >
          {liked[product.name] ? "❤️" : "♡"}
        </button>
        <img src={product.img} alt={product.name} />
        <p>{product.name}</p>
        <span>{product.price}</span>

        {cart[product.name] ? (
          cart[product.name] > 1 ? (
            <div className="cart-counter">
              <button onClick={() => decrementCart(product.name)}>-</button>
              <span>{cart[product.name]}</span>
              <button onClick={() => incrementCart(product.name)}>+</button>
            </div>
          ) : (
            <div className="cart-counter">
              <button
                onClick={() =>
                  setCart((prev) => {
                    const newCart = { ...prev };
                    delete newCart[product.name];
                    return newCart;
                  })
                }
              >
                -
              </button>
              <span>1</span>
              <button onClick={() => incrementCart(product.name)}>+</button>
            </div>
          )
        ) : (
          <button className="cart-btn" onClick={() => addToCart(product.name)}>
            🛒 Add to Cart
          </button>
        )}
      </div>
    ))}
  </div>
</div>
</div>

        {/* === Right Sidebar === */}
        <div className="right-sidebar">
          <div className="section">
            <h4 className="section-title">Income</h4>
            <div className="income-cards">
              <div className="income-card"><img src={pietoday} alt="Today" /><p>$129.80<br />Today</p></div>
              <div className="income-card"><img src={pieweek} alt="Week" /><p>$347.62<br />Weekly</p></div>
              <div className="income-card"><img src={piemonth} alt="Month" /><p>$897.66<br />Monthly</p></div>
            </div>
          </div>

          <div className="notifications">
            <h4>🔔 Notification</h4>
            <ul>
              <li>The fruit is almost finished, quickly refill</li>
              <li>Vegetable stock has been filled</li>
              <li>Fish stock has been reordered</li>
              <li>Fruit stock has been reordered</li>
              <li>All stocks have been refilled</li>
            </ul>
          </div>

          <div className="orders">
            <h4>Latest Order</h4>
            <table>
              <thead>
                <tr><th>Name</th><th>Goods</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr><td>Suresh</td><td>Salmon</td><td><button className="accept">Accept</button></td></tr>
                <tr><td>Omkar</td><td>Onion</td><td><button className="accept">Accept</button></td></tr>
                <tr><td>Tanuja</td><td>Tomato</td><td><button className="decline">Decline</button></td></tr>
                <tr><td>Pooja</td><td>Pineapple</td><td><button className="accept">Accept</button></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
