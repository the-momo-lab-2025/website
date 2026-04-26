import { useEffect, useState } from "react";
import { NavLink, Link, useSearchParams } from "react-router-dom";
import Logo from "../assets/logo.png";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiZomato, SiSwiggy } from "react-icons/si";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import OrderOptionsModal from "./OrderOptionModal";

export default function Header() {
  const [open, setOpen] = useState(false);

  const [params]=useSearchParams();

  const[openModal,setOpenModal]=useState(false);

  useEffect(()=>{
    if(params&&params?.get('orderNow')&&params?.get('orderNow')=='true'){
      setOpenModal(true)
    }
  },[params])

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Our Menu", to: "/menu" },
    { label: "Explore Franchise", to: "/franchise" },
    { label: "Our Branches", to: "/branches" },
    { label: "Contact Us", to: "/contact" },
  ];

  return (
    <motion.header
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`w-full h-[120px] lg:h-[130px] fixed text-white bg-red-700 flex justify-between items-center rounded-b-4xl lg:rounded-b-[50px] border-b-8 border-yellow-500 px-8 z-10`}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <Link to="/" className="flex items-center my-8">
          <img
            src={Logo}
            alt="The Momo Lab"
            className="h-24 lg:h-28 w-auto"
            loading="lazy"
          />
        </Link>
      </motion.div>

      <div>
        {/* Right Socials */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="hidden absolute right-2 top-0 md:flex items-center justify-end space-x-5 font-semibold p-4 csm-ft-secondary"
        >
          <div className="flex items-center space-x-3 text-sm">
            <span>Follow Us :</span>
            <a
              href="https://www.facebook.com/TML.Themomolab/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/themomolab.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
          </div>
          <div className="flex items-center space-x-2 border-l border-white pl-4 text-sm">
            <span>Order Online :</span>
            <a
              href="https://link.zomato.com/xqzv/rshare?id=5233045430563c8a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiZomato className="text-2xl" />
            </a>
            <a
              href="https://www.swiggy.com/direct/brand/264594?source=swiggy-direct&subSource=generic"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiSwiggy className="text-2xl" />
            </a>
          </div>
        </motion.div>

        {/* Top bar */}
        <div className="flex items-center justify-between gap-6 py-3 md:px-12">
          {/* Center Nav */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="hidden md:flex items-center space-x-8 font-bold text-lg mt-6"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * i, duration: 0.5 }}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-white transition-all duration-500 hover:text-yellow-300 csm-ft-secondary text-shadow-xs text-shadow-black ${isActive ? "text-yellow-300" : ""
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>
          <button
            className="md:mt-6 inline-flex py-2 px-4 csm-ft-secondary text-sm text-white font-medium justify-center items-center gap-[5px] 
            rounded-[10px_10px_20px_20px] border-[3px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-105 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer"
            onClick={() => {
              setOpenModal(true)
            }}
          >
            Order Now
          </button>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden z-5 text-3xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <MdOutlineRestaurantMenu /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobileMenu"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`fixed top-0 left-0 w-screen h-screen md:hidden bg-red-700 text-white flex flex-col items-center space-y-4 px-6 py-32`}
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `text-white text-lg transition-all duration-500 hover:text-yellow-300 csm-ft-secondary text-shadow-xs text-shadow-black ${isActive ? "text-yellow-300" : ""
                      }`
                    }
                    onClick={() => setOpen(false)} // close menu when clicked
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <div className="w-full flex flex-col items-center my-4 space-y-3 pt-4 border-t border-white csm-ft-secondary">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col items-center"
                >
                  <span className="m-0">Follow Us</span>
                  <div className="flex gap-3 p-4 justify-center text-3xl">
                    <a
                      href="https://www.facebook.com/TML.Themomolab/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaFacebook />
                    </a>
                    <a
                      href="https://www.instagram.com/themomolab.in"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaInstagram />
                    </a>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col items-center"
                >
                  <span className="m-0">Order Online</span>
                  <div className="flex gap-3 p-4 justify-center text-3xl">
                    <a
                      href="https://link.zomato.com/xqzv/rshare?id=5233045430563c8a"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SiZomato className="text-2xl" />
                    </a>
                    <a
                      href="https://www.swiggy.com/direct/brand/264594?source=swiggy-direct&subSource=generic"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SiSwiggy className="text-2xl" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <OrderOptionsModal open={openModal} setOpen={setOpenModal} />
    </motion.header>
  );
}
