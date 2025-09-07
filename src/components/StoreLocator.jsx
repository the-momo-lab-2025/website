import { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { SiSwiggy, SiZomato } from "react-icons/si";
import {branches} from '../assets/data'
import { motion, AnimatePresence } from "framer-motion";

export default function StoreLocator({ open, setOpen }) {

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
            <h1 className="csm-ft-primary text-red-600 mb-3">Visit Our Outlets</h1>
            {branches?.filter((branch)=>branch?.status=="Opened").map((branch,index) => (
              <div
                key={index}
                className="flex cursor-pointer items-center gap-3 bg-orange-50 my-1 border-2 border-orange-200 rounded-xl px-4 py-3 transition"
                onClick={() => {
                  window.open(branch?.link, "_blank");
                }}
              >
                <span className="text-sm select-none csm-ft-secondary fw-bold text-red-700 font-medium">
                  {branch?.name}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
