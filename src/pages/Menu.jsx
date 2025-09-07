import React, { useState,useEffect } from "react";
import OrderOptionModal from '../components/OrderOptionModal'
import achariMasala from "../assets/menu/1.png";
import zingyPeriPeri from "../assets/menu/2.png";
import royalAfghani from "../assets/menu/3.png";
import nawabiMalai from "../assets/menu/4.png";
import lehsuniTikka from "../assets/menu/5.png";
import kaaliMirch from "../assets/menu/6.png";
import chocolateBao from "../assets/menu/7.png";
import classicTikka from "../assets/menu/8.png";

// Steamed Momos
import mixVegMomo from "../assets/menu/9.png";
import chickenMomo from "../assets/menu/10.png";
import paneerMomo from "../assets/menu/11.png";
import cornAndCheeseMomo from "../assets/menu/12.png";
import kurkureMomo from "../assets/menu/13.png";

// Drinks
import aamPanna from "../assets/menu/14.png";
import masalaCoke from "../assets/menu/15.png";
import masalaLemonade from "../assets/menu/16.png";

import Bg from "../assets/momo-system.png";
import rocket from "../assets/momo-rocket.png";
import hungryMomo from "../assets/momo-hungry.png";

import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

export default function Menu() {

  const[openModal,setOpenModal]=useState(false);


  const tandooriMomos = [
    {
      image: achariMasala,
      title: "Achari Masala",
      desc: "Zesty, spicy, and lip-smacking-Achari flavours that hit all the right notes",
    },
    {
      image: zingyPeriPeri,
      title: "Zingy Peri Peri",
      desc: "Tangy, hot, and addictive-Peri Peri like you’ve never had before.",
    },
    {
      image: royalAfghani,
      title: "Royal Afghani",
      desc: "Aromatic, cheesy, and lightly spiced Afghani-style momos made for indulgence.",
    },
    {
      image: nawabiMalai,
      title: "Nawabi Malai",
      desc: "Mild, creamy, and aromatic-Malai magic with regal Nawabi spices.",
    },
    {
      image: lehsuniTikka,
      title: "Lehsuni Tikka",
      desc: "A bold blast of fried garlic and red-hot spice, not for the faint-hearted.",
    },
    {
      image: kaaliMirch,
      title: "Kaali Mirch",
      desc: "Spicy, earthy, and unapologetically bold-Kaali Mirch is pepper power on a plate",
    },
    {
      image: classicTikka,
      title: "Classic Tikka",
      desc: "Timeless mix of masalas, finished on the flame for a rich, smoky bite.",
    },
  ];

  const steamedMomos = [
    {
      image: mixVegMomo,
      title: "Mix Veg Momo",
      desc: "Wholesome veggies packed in a tender wrap with our legendary chutney",
    },
    {
      image: chickenMomo,
      title: "Chicken Momo",
      desc: "Juicy, perfectly spiced chicken wrapped in a soft shell-our most loved classic",
    },
    {
      image: paneerMomo,
      title: "Paneer Momo",
      desc: "A hit among vegetarians-flavour-packed paneer in every perfectly steamed bite",
    },
    {
      image: cornAndCheeseMomo,
      title: "Corn & Cheese",
      desc: "Soft corn meets gooey cheese in a momo that’s comforting and addictive",
    },
    {
      image: kurkureMomo,
      title: "Kurkure Momo",
      desc: "The perfect fusion-spiced filling wrapped in a golden, crackling shell",
    },
  ];

  const drinks = [
    {
      image: aamPanna,
      title: "Aam Panna",
      desc: "Tangy, minty, and cooling—Aam Panna that hits the spot every time",
    },
    {
      image: masalaCoke,
      title: "Masala Coke",
      desc: "Fizzy Coke meets bold Indian masalas—spicy, tangy, and instantly refreshing",
    },
    {
      image: masalaLemonade,
      title: "Masala Lemonade",
      desc: "Zesty lemon meets desi spice- our Masala Lemonade is pure, chilled refreshment",
    },
  ];

  const dessert = [
    {
      image: chocolateBao,
      title: "Chocolate Bao",
      desc: "Sweet, soft, and sinful-our Chocolate Bao is the momo reimagined as dessert.",
    },
  ]

  useEffect(() => {
    // check if URL has a hash like #section1
    const hash = window.location.hash?.substring(1); // remove the #
    let element = null;

    if (hash) {
      element = document.getElementById(hash);
    }

    // fallback to menu if no valid hash
    if (!element) {
      element = document.getElementById("menu");
    }

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <section id="menu">
      <Helmet>
        {/* Title */}
        <title>The Momo Lab Menu | Steamed, Fried & Specialty Momos in Bangalore</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Explore The Momo Lab menu – from classic steamed momos to fried, tandoori, and cheesy delights. Freshly handmade momos in Bangalore crafted with love!"
        />

        {/* Keywords */}
        <meta
          name="keywords"
          content="momo menu Bangalore, best momos in Bangalore, The Momo Lab menu, steamed momos, fried momos, tandoori momos, cheese momos, momo shop Bangalore"
        />

        {/* Author */}
        <meta name="author" content="The Momo Lab" />

        {/* Open Graph (Social Sharing) */}
        <meta property="og:title" content="The Momo Lab Menu | Steamed, Fried & Specialty Momos" />
        <meta
          property="og:description"
          content="Discover The Momo Lab menu – handmade momos in Bangalore including steamed, fried, tandoori, and cheesy specialties!"
        />
        <meta
          property="og:image"
          content="https://themomolab.in/assets/logo.png"
        />
        <meta property="og:url" content="https://themomolab.in/menu" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Momo Lab Menu | Steamed, Fried & Specialty Momos" />
        <meta
          name="twitter:description"
          content="Handmade momos in Bangalore – steamed, fried, cheesy, and more. Explore The Momo Lab menu today!"
        />
        <meta name="twitter:image" content="https://themomolab.in/assets/logo.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://themomolab.in/menu" />
      </Helmet>

      <div className="pt-32 pb-12">
        <div
          className="h-[90vh] lg:h-[70vh] relative bg-cover bg-center rounded-xl"
          style={{ backgroundImage: `url(${Bg})` }}
        >
          {/* Left Rocket */}
          <motion.img
            className="w-[100px] md:w-[120px] lg:w-[150px] absolute -top-4 lg:top-[5%] left-5 lg:left-[15%] z-3"
            src={rocket}
            alt="Best Momo Shop in Bangalore"
            loading='lazy'
            animate={{
              y: [0, -15, 0], // floating up & down
              rotate: [-2, 2, -2], // slight tilt
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Right Rocket */}
          <motion.img
            className="w-[100px] md:w-[120px] lg:w-[150px] absolute bottom-0 lg:-bottom-12 right-5 lg:right-[15%] rotate-y-180 z-3"
            src={rocket}
            alt="Best Momo Shop in Bangalore"
            loading='lazy'
            animate={{
              y: [0, 15, 0], // floating opposite direction
              rotateZ: [-2, 2, -2],
              rotateY: [180, 180, 180]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Overlay with Text */}
          <div className="w-full h-full bg-white/80 absolute top-0 left-0 flex flex-col justify-center items-center px-4">
            <motion.h1
              className="text-4xl text-red-700 csm-ft-primary text-center text-shadow-xl text-shadow-white"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              The Momo Lab Menu
            </motion.h1>

            <motion.h3
              className="text-2xl text-yellow-600 my-6 csm-ft-primary text-center text-shadow-xl text-shadow-white"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            >
              Because One Plate is Never Enough!
            </motion.h3>

            <motion.p
              className="text-center csm-ft-secondary text-black px-4 md:px-16 lg:px-32 text-shadow-xl text-shadow-white"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            >
              From steamed classics to cheesy fusions, our momos are made fresh,
              juicy, and absolutely addictive. Warning: you might not stop at just
              one plate.
            </motion.p>
          </div>
        </div>
        {/* Tandoori Momos */}
        <div className="my-12 flex flex-col items-start px-4 lg:px-8" id="tandoori" >
          <div className="w-fit px-12 border-b-6 border-r-6 rounded-b-xl rounded-t-4xl py-6 bg-red-700">
            <h1 className=" text-2xl lg:text-3xl text-yellow-300 csm-ft-primary">
              Tandoori Momos
            </h1>
          </div>
          <h4 className="my-6 csm-ft-secondary leading-relaxed text-lg lg:text-xl">
            Smoky, spicy, and charred to perfection – an Indian twist to the
            Himalayan legend.
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {tandooriMomos?.map((momo, index) => {
              return (
                <div
                  className="px-3 py-4 shadow-xl rounded-2xl mt-24 relative border-x-2 border-b-8 border-yellow-600"
                  key={index}
                >
                  <img
                    className="w-full -translate-y-20 object-cover rounded-[50%] p-1 shadow-xl transition-all duration-500 hover:-translate-y-24"
                    src={momo?.image}
                    alt={`The Momo Lab Bangalore - ${momo?.title}`}
                    loading='lazy'
                  />
                  <h4 className="text-center -translate-y-14 text-yellow-600 csm-ft-primary text-xl">
                    {momo?.title}
                  </h4>
                  <p className="text-center csm-ft-secondary -translate-y-8">
                    {momo?.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        {/* Steamed Momos */}
        <div className="my-12 flex flex-col items-end px-4 lg:px-8" id="steamed">
          <div className="w-fit px-12 border-b-6 border-l-6 rounded-b-xl rounded-t-4xl py-6 bg-red-700">
            <h1 className=" text-2xl lg:text-3xl text-yellow-300 csm-ft-primary">
              Steamed Momos
            </h1>
          </div>
          <h4 className="my-6 csm-ft-secondary leading-relaxed text-lg lg:text-xl">
            Soft, fluffy, and straight out of the steamer – this is where the
            momo story begins.
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {steamedMomos?.map((momo, index) => {
              return (
                <div
                  className="px-3 py-4 shadow-xl rounded-2xl mt-24 relative border-x-2 border-b-8 border-yellow-600"
                  key={index}
                >
                  <img
                    className="w-full -translate-y-20 object-cover rounded-[50%] p-1 shadow-xl transition-all duration-500 hover:-translate-y-24"
                    src={momo?.image}
                    alt={`The Momo Lab Bangalore - ${momo?.title}`}
                    loading='lazy'
                  />
                  <h4 className="text-center -translate-y-14 text-yellow-600 csm-ft-primary text-xl">
                    {momo?.title}
                  </h4>
                  <p className="text-center csm-ft-secondary -translate-y-8">
                    {momo?.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Drinks*/}
        <div className="my-12 flex flex-col items-start px-4 lg:px-8" id="drink" >
          <div className="w-fit px-12 border-b-6 border-l-6 rounded-b-xl rounded-t-4xl py-6 bg-red-700">
            <h1 className=" text-2xl lg:text-3xl text-yellow-300 csm-ft-primary">
              Drinks
            </h1>
          </div>
          <h4 className="my-6 csm-ft-secondary leading-relaxed text-lg lg:text-xl">
            No momo is complete without a refreshing drink.
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {drinks?.map((momo, index) => {
              return (
                <div
                  className="px-3 py-4 shadow-xl rounded-2xl mt-24 relative border-x-2 border-b-8 border-yellow-600"
                  key={index}
                >
                  <img
                    className="w-full -translate-y-20 object-cover rounded-[50%] p-1 shadow-xl transition-all duration-500 hover:-translate-y-24"
                    src={momo?.image}
                    alt={`The Momo Lab Bangalore - ${momo?.title}`}
                    loading='lazy'
                  />
                  <h4 className="text-center -translate-y-14 text-yellow-600 csm-ft-primary text-xl">
                    {momo?.title}
                  </h4>
                  <p className="text-center csm-ft-secondary -translate-y-8">
                    {momo?.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desserts */}
        <div className="my-12 flex flex-col items-end px-4 lg:px-8" id="drink" >
          <div className="w-fit px-12 border-b-6 border-l-6 rounded-b-xl rounded-t-4xl py-6 bg-red-700">
            <h1 className=" text-2xl lg:text-3xl text-yellow-300 csm-ft-primary">
              Desserts
            </h1>
          </div>
          <h4 className="my-6 csm-ft-secondary leading-relaxed text-lg lg:text-xl">
            No momo is complete without a sweet surprise.
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {dessert?.map((momo, index) => {
              return (
                <div
                  className="px-3 py-4 shadow-xl rounded-2xl mt-24 relative border-x-2 border-b-8 border-yellow-600"
                  key={index}
                >
                  <img
                    className="w-full -translate-y-20 object-cover rounded-[50%] p-1 shadow-xl transition-all duration-500 hover:-translate-y-24"
                    src={momo?.image}
                    alt={`The Momo Lab Bangalore - ${momo?.title}`}
                    loading='lazy'
                  />
                  <h4 className="text-center -translate-y-14 text-yellow-600 csm-ft-primary text-xl">
                    {momo?.title}
                  </h4>
                  <p className="text-center csm-ft-secondary -translate-y-8">
                    {momo?.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          <div className="w-full flex justify-center">
            <motion.img
              className="col-span-1 w-[70%] sm:w-[60%]"
              src={hungryMomo}
              alt="Feel Hungry Order now on The Momo Lab"
              loading='lazy'
              animate={{
                translateX: [-2, 4, -2],
                scale: [1, 1.02, 1], // zoom in & out
              }}
              transition={{
                duration: 2, // speed of animation
                repeat: Infinity, // loop forever
                ease: "easeInOut",
              }}
            />
          </div>
          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center ">
            <h1 className="csm-ft-primary text-center text-3xl text-red-600">
              Hungry already?
            </h1>
            <p className="text-center csm-ft-secondary text-lg my-4">
              Click below and let Bangalore’s best momos find their way to your
              plate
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
  );
}
