import React from 'react';
import Logo from "../assets/logo.png";
import { Link, NavLink } from 'react-router-dom';
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiZomato, SiSwiggy } from "react-icons/si";
import { motion } from "framer-motion";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function Footer() {
  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Our Menu", to: "/menu" },
    { label: "Explore Franchise", to: "/franchise" },
    { label: "Our Branches", to: "/branches" },
    { label: "Contact Us", to: "/contact" },
  ];

  return (
    <motion.footer
      className="w-full px-4 lg:px-8 pt-8 bg-red-700 border-t-6 border-yellow-500"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
    >
      {/* Logo + Title + Tagline */}
      <motion.div
        className="w-full flex flex-col items-center justify-center"
        variants={fadeUp}
      >
        <Link to="/" className="flex items-center">
          <motion.img
            src={Logo}
            alt="The Momo Lab"
            className="h-24 lg:h-28 w-auto"
            whileHover={{ scale: 1.1, rotate: -2 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </Link>
        <h3 className="text-3xl csm-ft-primary text-yellow-300 my-2">
          The Momo Lab <sup>&reg;</sup>
        </h3>
        <p className="text-sm lg:text-base text-center my-3 csm-ft-secondary text-white">
          The Momo Lab – Bangalore’s favorite momo shop, serving fresh steamed,
          fried, and tandoori momos across HSR Layout, Koramangala, Brookefield,
          and more. Order online for quick delivery or visit us for the best
          momos in town.
        </p>
      </motion.div>

      {/* Links & Socials */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-4"
        variants={staggerContainer}
      >
        {/* Quick Links */}
        <motion.div
          className="lg:mx-auto flex flex-col items-center lg:items-start"
          variants={fadeUp}
        >
          <h6 className="text-2xl csm-ft-secondary text-yellow-300 font-bold">
            Quick Links
          </h6>
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className="block text-lg my-2 text-white transition-all duration-500 hover:text-yellow-300 hover:translate-x-1 csm-ft-secondary"
            >
              {link.label}
            </NavLink>
          ))}
        </motion.div>

        {/* Follow Us */}
        <motion.div className="mx-auto flex flex-col" variants={fadeUp}>
          <h6 className="text-2xl csm-ft-secondary text-yellow-300 font-bold">
            Follow Us
          </h6>
          <div className="text-white text-4xl flex justify-center my-3 gap-4">
            <motion.a
              href="https://www.facebook.com/TML.Themomolab/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/themomolab.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </motion.a>
          </div>
        </motion.div>

        {/* Order On */}
        <motion.div className="mx-auto flex flex-col" variants={fadeUp}>
          <h6 className="text-2xl csm-ft-secondary text-yellow-300 font-bold mt-3">
            Order on
          </h6>
          <div className="text-white text-4xl flex justify-center my-3 gap-4">
            <motion.a
              href="https://link.zomato.com/xqzv/rshare?id=5233045430563c8a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiZomato />
            </motion.a>
            <motion.a
              href="https://www.swiggy.com/direct/brand/264594?source=swiggy-direct&subSource=generic"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiSwiggy />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer Bottom */}
      <motion.div className="pb-4" variants={fadeUp}>
        <p className="text-xs text-center csm-ft-secondary text-white">
          All rights reserved &copy; {new Date()?.getFullYear()} - The Momo Lab
        </p>
        <p className="text-xs text-center csm-ft-secondary text-yellow-300 my-2">
          🍜 Crafted by{" "}
          <a
            href="https://www.linkedin.com/in/balaharisankar"
            target="_blank"
            rel="noopener noreferrer"
          >
            balaharisankar
          </a>{" "}
          with endless plates of momos
        </p>

      </motion.div>
    </motion.footer>
  );
}
