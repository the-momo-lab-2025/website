import React, { useState } from 'react'
import Bg from '../assets/bangalore.png';
import momoDelivery from '../assets/momo-delivery.png'
import { branches } from '../assets/data'
import OrderOptionModal from '../components/OrderOptionModal'

import { Helmet } from "react-helmet";
import { motion } from 'framer-motion';

export default function OurBranches() {

    const[openModal,setOpenModal]=useState(false);

    React.useEffect(() => {
        const element = document.getElementById("branches"); // replace with your id
        if (element) {
            element.scrollIntoView({ behavior: "smooth" }); // scroll smoothly
        }
    }, []); // runs once when component mounts

    return (
        <section id="branches">

            <Helmet>
                {/* Title */}
                <title>The Momo Lab Branches | Find Our Momo Shops in Bangalore</title>

                {/* Meta Description */}
                <meta
                    name="description"
                    content="Discover The Momo Lab branches in Bangalore. Visit our momo shops across the city for fresh, handmade momos, chutneys, and more!"
                />

                {/* Keywords */}
                <meta
                    name="keywords"
                    content="The Momo Lab branches, momo shop Bangalore, best momo outlets in Bangalore, momo restaurants near me, fresh handmade momos"
                />

                {/* Author */}
                <meta name="author" content="The Momo Lab" />

                {/* Open Graph (Social Sharing) */}
                <meta property="og:title" content="The Momo Lab Branches | Momo Shops in Bangalore" />
                <meta
                    property="og:description"
                    content="Find The Momo Lab outlets in Bangalore. Drop by for delicious steamed, fried, and tandoori momos today!"
                />
                <meta property="og:image" content="https://themomolab.in/assets/logo.png" />
                <meta property="og:url" content="https://themomolab.in/branches" />
                <meta property="og:type" content="website" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="The Momo Lab Branches | Momo Shops in Bangalore" />
                <meta
                    name="twitter:description"
                    content="Looking for The Momo Lab near you? Explore our branches in Bangalore and taste the momo magic!"
                />
                <meta name="twitter:image" content="https://themomolab.in/assets/logo.png" />

                {/* Canonical URL */}
                <link rel="canonical" href="https://themomolab.in/branches" />
            </Helmet>

            <div className="pt-32 pb-16">
                <div
                    className="h-[90vh] lg:h-[60vh] relative bg-cover bg-center rounded-xl"
                    style={{ backgroundImage: `url(${Bg})` }}
                >
                    <motion.div
                        className="w-full h-full bg-gradient-to-b from-white to-white/70 absolute top-0 left-0 flex flex-col justify-start pt-16 items-center px-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <motion.h1
                            className="text-4xl text-red-700 csm-ft-primary text-center text-shadow-xl text-shadow-white"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        >
                            The Momo Lab Across Bangalore
                        </motion.h1>
                        <motion.h3
                            className="text-2xl text-yellow-600 my-6 csm-ft-primary text-center text-shadow-xl text-shadow-white"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                        >
                            Find Your Nearest Lab!
                        </motion.h3>
                        <motion.p
                            className="text-center csm-ft-secondary text-black px-4 md:px-16 lg:px-32 text-shadow-xl text-shadow-white"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
                        >
                            We’re on a mission to make every corner of Bangalore a momo corner.
                            Here’s where you can find us (and maybe some happy momo addicts too 😋)
                        </motion.p>
                    </motion.div>
                </div>
                <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 mb-8 px-4 md:px-8' >
                    {
                        branches?.map((branch, index) => {
                            return (
                                <div key={index} className='bg-red-50 p-4 rounded-xl' >
                                    <h1 className='text-2xl csm-ft-primary text-red-600 my-3 leading-relaxed' >{branch?.name}</h1>
                                    <a className='csm-ft-secondary' href={branch?.link} target='_blank' rel='norefferer' >
                                        <span className='py-4 leading-relaxed' >{branch?.address}</span>
                                    </a>
                                    <p className='w-fit px-4 py-2 rounded-3xl csm-ft-secondary text-white text-sm border-3 border-yellow-300 my-4 bg-red-700 cursor-pointer' onClick={()=>{
                                        if(branch?.status=="Opened")
                                            window.open(branch?.link,'_blank')
                                    }} >{
                                        branch?.status=="Opened"?
                                        "Directions to the Outlet":"Closed"
                                    }</p>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
                    <div className="w-full flex justify-center">
                        <motion.img
                            className="col-span-1 w-[70%] sm:w-[60%]"
                            src={momoDelivery}
                            alt="Feel Hungry Order now on The Momo Lab"
                            loading='lazy'
                            animate={{
                                translateX:[-15,15,-15]
                             }} // move to off-screen right
                            transition={{
                                duration: 4, // time to cross screen
                                repeat: Infinity, // loop endlessly
                                repeatType: "loop",
                                ease: "linear", // smooth constant speed
                            }}
                        />
                    </div>
                    <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center ">
                        <h1 className="csm-ft-primary text-center text-3xl text-red-600">
                            Can’t Make it to a Outlet?
                        </h1>
                        <p className="text-center csm-ft-secondary text-lg my-4">
                            Order online and get steaming hot momos delivered straight to your door
                        </p>
                        <button
                            className="my-3 inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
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
                </div>
            </div>
            <OrderOptionModal open={openModal} setOpen={setOpenModal} />
        </section>
    )
}
