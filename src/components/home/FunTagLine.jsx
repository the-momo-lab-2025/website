import React from 'react'
import momo from '../../assets/momos-scientist.png'
import { motion } from "framer-motion";

export default function FunTagLine() {
  return (
    <div className='relative w-full px-4 lg:px-8 py-12 bg-red-700' >
      <h6 className='csm-ft-primary text-white text-end lg:text-center md:me-8' >We are Hunger Management Experts!!!</h6>
      <h1 className='text-end lg:text-center csm-ft-primary my-6 text-5xl text-white md:me-8' >E<span className='text-yellow-300' >=</span>MC<sup>2</sup></h1>
      <p className='text-end lg:text-center font-bold text-lg text-white csm-ft-secondary md:me-8' >Energy = <span className='text-yellow-300' >Momo</span> + <span className='text-yellow-300' >Chutney</span><sup>2</sup></p>
      <motion.img
        className="h-[150px] lg:h-full absolute bottom-16 lg:top-0 left-3 lg:left-12"
        src={momo}
        alt="best momos in bangalore"
        loading='lazy'
        animate={{
          scale: [1, 1.03, 1], // zoom in/out slightly
          rotate: [-2, 0, -2], // small shake
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
      />
      <p className="absolute text-center bottom-2 lg:-right-8 lg:top-[50%] lg:-translate-y-[50%] lg:rotate-90 text-md lg:text-2xl csm-ft-primary font-black text-transparent [-webkit-text-stroke:.3px_#fff000]">
        #<span className='[-webkit-text-stroke:.5px_#fff]' >MOMO</span>LOGY<br />
      </p>
    </div>
  )
}
