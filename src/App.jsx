import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import Header from "./components/Header";
import "./App.css";
import Footer from "./components/Footer";
import StoreLocator from "./components/StoreLocator";
import { HiOutlineLocationMarker } from "react-icons/hi";
export default function App() {
  const[openModal,setOpenModal]=useState(false);
  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <Outlet />
      </main>
      <a
        href="https://api.whatsapp.com/send?phone=918050646415&text=Hey%20The%20Momo%20Lab!%20%F0%9F%98%8B%20I%E2%80%99m%20craving%20some%20momos%20right%20now%20%F0%9F%A5%9F%F0%9F%94%A5%20Can%20you%20help%20me%20place%20an%20order?%20%F0%9F%99%8C"
        target="_blank"
        rel="noreferrer"
        className="z-10 fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
        title="Chat with us on WhatsApp"
      >
        <FaWhatsapp size={28} />
      </a>
      <p
        title="Store Locator"
        className="z-10 fixed bottom-22 right-6 bg-orange-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
        onClick={()=>{
          setOpenModal(true)
        }}
      >
        <HiOutlineLocationMarker size={28} />
      </p>
      <Footer />
      <StoreLocator open={openModal} setOpen={setOpenModal} />
    </div>
  );
}
