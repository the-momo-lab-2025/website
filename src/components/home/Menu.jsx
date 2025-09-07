import React from "react";
import { useNavigate } from "react-router-dom";
import Bg from "../../assets/momo-pattern.png";
import tandoori from "../../assets/thandoori.jpeg";
import steamed from "../../assets/steamed.png";
import drink from "../../assets/drink.png";

export default function Menu() {
  const navigate=useNavigate()
  return (
    <section
      className="pt-16 pb-8 bg-gray-50 bg-cover"
      id="menu"
      style={{ backgroundImage: `url(${Bg})` }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 csm-ft-primary text-red-700 text-shadow-sm text-shadow-white">
            <span className="text-yellow-600">Our</span> Menu
          </h2>
          <p className="text-lg text-gray-600 csm-ft-secondary text-shadow-sm text-shadow-white">
            Fuel your hunger with momos, cool it down with drinks, repeat
            happiness all day!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer select-none" onClick={()=>{
            navigate('/menu#thandoori')
          }}>
            <img
              src={tandoori}
              alt="Tandoori Momos"
              className="w-full h-64 object-cover"
              loading='lazy'
            />
            <div className="p-5 text-center">
              <h3 className="text-2xl font-semibold csm-ft-primary text-red-500 text-shadow-xs text-shadow-yellow-300">
                Tandoori Momos
              </h3>
              <p className="text-black mt-2 mb-4 csm-ft-secondary">
                Smoky, spicy, and served with chutney.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer select-none" onClick={()=>{
            navigate('/menu#steamed')
          }}>
            <img
              src={steamed}
              alt="Steamed Momos"
              className="w-full h-64 object-cover"
              loading='lazy'
            />
            <div className="p-5 text-center">
              <h3 className="text-2xl font-semibold csm-ft-primary text-red-500 text-shadow-xs text-shadow-yellow-300">
                Steamed Momos
              </h3>
              <p className="text-black mt-2  mb-4 csm-ft-secondary">
                Fresh, healthy, and absolutely addictive.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer select-none" onClick={()=>{
            navigate('/menu#drink')
          }}>
            <img
              src={drink}
              alt="Soft Drinks"
              className="w-full h-64 object-cover"
              loading='lazy'
            />
            <div className="p-5 text-center">
              <h3 className="text-2xl font-semibold csm-ft-primary text-red-500 text-shadow-xs text-shadow-yellow-300">
                Soft Drinks
              </h3>
              <p className="text-black mt-2  mb-4 csm-ft-secondary">
                Cool and refreshing with every bite.
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-center my-4" >
            <button
          className="my-6 inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
            rounded-[10px_10px_30px_30px] border-[4px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-105 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer"
            onClick={()=>{
              navigate('/menu')
            }}
        >
          View More
        </button>
        </div>
      </div>
    </section>
  );
}
