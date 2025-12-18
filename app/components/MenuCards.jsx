"use client";

import React, { useEffect, useState } from "react";

const MenuCard = ({ title, description, img, price }) => {
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((item) => item.title === title);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ title, description, img, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item added to cart");
  };

  return (
    <div className="border-white shadow-2xl rounded-2xl w-full bg-black overflow-hidden">
      <img src={img} alt={title} className="w-full h-60 object-cover" />
      <div className="text-white m-4">
        <div className="flex justify-between items-center mb-1">
          <h1 className="font-bold text-2xl">{title}</h1>
          <p className="text-lg text-cyan-400 font-semibold">${price}</p>
        </div>
        <button onClick={addToCart} className="text-blue-700 mb-2">
          Add to shopping Cart
        </button>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
};

// Menu Cards container
const MenuCards = () => {
  const [menuList, setMenuList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/menu");
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setMenuList(data); // Make sure data is an array
      } catch (err) {
        console.error(err);
        setError("Failed to load menu items.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading menu...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[40px] max-w-[1240px] mx-auto">
      {menuList.map((item) => (
        <MenuCard
          key={item._id}          // Use MongoDB _id as key
          title={item.title}
          description={item.description}
          img={item.img}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default MenuCards;