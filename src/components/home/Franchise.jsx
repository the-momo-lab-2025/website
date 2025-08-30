import React from "react";
import { useNavigate } from "react-router-dom";

export default function Franchise() {
  const navigate=useNavigate()
  return (
    <section className="py-12 bg-red-700">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-yellow-300 mb-4 csm-ft-primary">
          <span className="text-white">Franchise</span> With Us 🥟
        </h2>
        <p className="text-lg text-white max-w-2xl mx-auto mb-6 csm-ft-secondary ">
          Love momos as much as we do? 🚀 Join{" "}
          <span className="font-semibold text-yellow-300">The Momo Lab</span> family
          and turn cravings into business! From training to chutney-powered
          marketing 🌶️ – we’ve got your back.
        </p>
        <p className="csm-ft-primary text-xl font-extrabold text-transparent uppercase tracking-wide [-webkit-text-stroke:.5px_#fff000] mb-6">
          MOMOS + YOU ={" "}
          <span className="[-webkit-text-stroke:.5px_#fff]">
            BUSINESS SUCCESS
          </span>
        </p>
        <button
          className="mt-4 inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
            rounded-[10px_10px_30px_30px] border-[4px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-105 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer"
            onClick={()=>{
              navigate('/franchise')
            }}
        >
          Became a Partner
        </button>
      </div>
    </section>
  );
}
