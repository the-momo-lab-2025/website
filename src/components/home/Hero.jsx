import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import HeroVideo from "../../assets/hero.webm";
import OrderOptionModal from '../OrderOptionModal'

export default function Hero() {
  const navigate = useNavigate();
  const[openModal,setOpenModal]=React.useState(false);

  return (
    <motion.section
      className="w-full h-screen relative bg-red-100 hero"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }} // 👈 animates only first time when 30% visible
    >
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-3"
        src={HeroVideo}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/80 z-4"></div>
      <div className="absolute w-full h-full flex justify-center items-center flex-col z-5">
        <h1 className="text-3xl lg:text-4xl text-center px-4 text-white font-bold csm-ft-primary leading-relaxed">
          <span className="text-yellow-300">The Momo Lab</span> – Taste That Travels, <br />
          <span className="text-red-500"> Flavor That Stays</span>
        </h1>
        <h3 className="text-center text-white !font-light csm-ft-secondary text-base lg:text-lg px-4 py-6">
          Experience a new emotion of momos that will tickle your taste buds &
          create a chemical locha never witnessed before @ Bangalore
        </h3>
        <button
          className="my-6 inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
            rounded-[10px_10px_30px_30px] border-[4px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-105 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer"
          onClick={() => {
            setOpenModal(true)
          }}
        >
          Order Now
        </button>
      </div>
      <OrderOptionModal open={openModal} setOpen={setOpenModal} />
    </motion.section>
  );
}
