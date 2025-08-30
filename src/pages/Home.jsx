import React from "react";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import FunTagLine from "../components/home/FunTagLine";
import Menu from "../components/home/Menu";
import Franchise from "../components/home/Franchise";
import CustomerReviews from "../components/home/CustomerReviews";
import Gallery from "../components/home/Gallery";
import { Helmet } from "react-helmet";

export default function Home() {
  React.useEffect(() => {
    const element = document.getElementById("home"); // replace with your id
    if (element) {
      element.scrollIntoView({ behavior: "smooth" }); // scroll smoothly
    }
  }, []); // runs once when component mounts
  return (
    <div className="w-full pt-16" id="home">
      <Helmet>
        {/* Title */}
        <title>The Momo Lab | Fresh Handmade Momos in Bangalore</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="The Momo Lab – serving fresh, handmade momos in Bangalore. Explore our delicious menu of steamed, fried, and specialty momos crafted with love!"
        />

        {/* Keywords */}
        <meta
          name="keywords"
          content="momos in Bangalore, best momos, momo shop Bangalore, handmade momos, The Momo Lab, steamed momos, fried momos, dumplings Bangalore"
        />

        {/* Author */}
        <meta name="author" content="The Momo Lab" />

        {/* Open Graph for Social Media */}
        <meta
          property="og:title"
          content="The Momo Lab | Fresh Handmade Momos in Bangalore"
        />
        <meta
          property="og:description"
          content="Serving Bangalore with the tastiest handmade momos – steamed, fried, and bursting with flavor!"
        />
        <meta
          property="og:image"
          content="https://themomolab.in/assets/logo.png"
        />
        <meta property="og:url" content="https://themomolab.in" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="The Momo Lab | Fresh Handmade Momos in Bangalore"
        />
        <meta
          name="twitter:description"
          content="Explore The Momo Lab’s menu – the ultimate momo destination in Bangalore!"
        />
        <meta
          name="twitter:image"
          content="https://themomolab.in/assets/logo.png"
        />

        {/* Canonical URL */}
        <link rel="canonical" href="https://themomolab.in" />
      </Helmet>
      <Hero />
      <About />
      <FunTagLine />
      <Menu />
      <Franchise />
      <CustomerReviews />
      <Gallery />
    </div>
  );
}
