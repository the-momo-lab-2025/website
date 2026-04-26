import { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { SiSwiggy, SiZomato } from "react-icons/si";
import classNames from "classnames";
import Ownly from '../assets/icons/ownly.png'
import { motion, AnimatePresence } from "framer-motion";

export default function OrderOptionsModal({ open, setOpen }) {
  const options = [
    {
      name: "Swiggy",
      link: "https://www.swiggy.com/direct/brand/264594?source=swiggy-direct&subSource=generic",
      icon: <SiSwiggy className="w-8 h-8 text-orange-500" />,
      color: "bg-orange-100 hover:bg-orange-200",
    },
    {
      name: "Zomato",
      link: "https://link.zomato.com/xqzv/rshare?id=5233045430563c8a",
      icon: <SiZomato className="w-8 h-8 text-red-500" />,
      color: "bg-red-100 hover:bg-red-200",
    },
    {
      name: "Ownly - Lowest Prices",
      link: "https://ownly.onelink.me/tMlo?deep_link_value=ownlyapp%3A%2F%2Fbrand%2FBR412415",
      icon: <img  src={Ownly} alt="ownly" />,
      color: "w-12 h-12 bg-rose-400 hover:bg-rose-600",
    },
    {
      name: "Pick Up Order",
      link: "https://wa.me/917975644146?text=Hi%20TML01", // replace with your number
      icon: <FaWhatsapp className="w-8 h-8 text-green-500" />,
      color: "bg-green-100 hover:bg-green-200",
    },
  ];

  // 🔹 Prevent scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="w-screen h-screen bg-black/50 fixed top-0 left-0 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="p-6 min-w-xs max-w-lg bg-white flex flex-col rounded-xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <h1 className="csm-ft-primary text-red-600 mb-3">Order Now on</h1>
            {options.map((opt) => (
              <div
                key={opt.name}
                className="flex cursor-pointer items-center gap-3 bg-orange-50 my-1 border-2 border-orange-100 rounded-xl px-4 py-3 hover:shadow-md transition"
                onClick={() => {
                  window.open(opt.link, "_blank");
                }}
              >
                <div className={`p-3 rounded-full ${opt.color}`}>{opt.icon}</div>
                <span className="text-base select-none csm-ft-secondary fw-bold text-red-700 font-medium">
                  {opt.name}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
