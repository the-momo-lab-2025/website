import React from 'react'
import Bg from '../../assets/momo-pattern.png'
import momo from '../../assets/momochar1.png'
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-12 bg-white w-full min-h-[50vh] px-4 lg:px-8 py-8 bg-contain" style={{ backgroundImage: `url(${Bg})` }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 csm-ft-primary leading-relaxed text-yellow-600">
              Why Choose <span className='text-red-700' >The Momo Lab?</span>
            </h2>
            <p className="text-lg text-shadow-lg text-shadow-white leading-relaxed text-black csm-ft-secondary">
              At <span className='text-red-700' > The Momo Lab</span>, Bangalore, we believe momos are more than just food – they’re an experience.
              Our chefs bring together authentic Tibetan, Nepali, and North-Eastern momo recipes while experimenting
              with fusion flavors to satisfy every craving.
            </p>
            <ul className="mt-6 space-y-3 text-black text-md csm-ft-secondary">
              <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                <span className="text-green-600">🥟</span> 100% Fresh & Handmade
              </li>
              <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                <span className="text-green-600">🥟</span> Wide Range of Veg & Non-Veg Momos
              </li>
              <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                <span className="text-green-600">🥟</span> Hygienic Kitchen & Fast Delivery
              </li>
              <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                <span className="text-green-600">🥟</span> Perfect for Parties, Office Lunches & Late-Night Cravings
              </li>
            </ul>
          </div>
          <div className="flex justify-center">
            <motion.img
              src={momo}
              loading='lazy'
              alt="The Momo Lab - HSR Layout, Bangalore"
              className="rounded-2xl max-w-3xs lg:max-w-xs"
              animate={{ y: [0, -10, 0] }} // bounce effect
              transition={{
                duration: 1.5, // speed of bounce
                repeat: Infinity, // loop forever
                repeatType: "loop", // continuous
                ease: "easeInOut", // smooth bounce
              }}
            />
          </div>

        </div>
      </div>
    </section>
  )
}
