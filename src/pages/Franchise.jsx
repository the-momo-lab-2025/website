import React, { useState } from "react";
import Bg from "../assets/franchise.png";
import heyMomo from '../assets/hey-momo.png'
import { motion } from "framer-motion";

import { Helmet } from "react-helmet";

export default function Franchise() {

    React.useEffect(() => {
        const element = document.getElementById("franchise"); // replace with your id
        if (element) {
            element.scrollIntoView({ behavior: "smooth" }); // scroll smoothly
        }
    }, []); // runs once when component mounts

    const [formData, setFormData] = React.useState({
        name: "",
        email: "",
        phone: "",
        city: "",
        message: "",
    });

    const [errors, setErrors] = React.useState({});
    const [submitted, setSubmitted] = React.useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /[6789]{1}[0-9]{9}/

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" }); // Clear error on change
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email))
            newErrors.email = "Invalid email address";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        else if (!phoneRegex.test(formData.phone))
            newErrors.phone = "Invalid phone number (Ex : 9876543210)";
        if (!formData.city.trim()) newErrors.city = "City is required";
        if (!formData.message.trim()) newErrors.message = "Message is required";

        return newErrors;
    };

    async function sendData() {
        setSubmitting(true)
        const formUrl =
            `${import.meta.env.VITE_FRANCHISE_FORM_URL}/formResponse`;

        const params = new URLSearchParams();
        params.append(import.meta.env.VITE_FRANCHISE_FORM_NAME_ID, formData.name);
        params.append(import.meta.env.VITE_FRANCHISE_FORM_EMAIL_ID, formData.email);
        params.append(import.meta.env.VITE_FRANCHISE_FORM_PHONE_ID, formData.phone);
        params.append(import.meta.env.VITE_FRANCHISE_FORM_CITY_ID, formData.city);
        params.append(import.meta.env.VITE_FRANCHISE_FORM_MESSAGE_ID, formData.message);

        try {
            await fetch(formUrl, {
                method: "POST",
                body: params,
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                mode: "no-cors", // 👈 important for frontend
            });
            setFormData({ name: "", email: "", phone: "", city: "", message: "" });
            setSubmitting(false)
        } catch (err) {
            console.error(err);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitted(false)
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSubmitted(false);
        } else {
            setErrors({});
            await sendData()
            setSubmitted(true);
            // Reset form
            setFormData({ name: "", email: "", phone: "", city: "", message: "" });
        }
    };

    const steps = [
        {
            step: 'Apply Online',
            desc: 'Fill in your details, and we’ll reach out faster than our momos disappear.'
        },
        {
            step: 'Get Trained ',
            desc: 'Learn the recipes, kitchen tricks, and all the secrets to make customers drool.'
        }, {
            step: 'Open Your Lab ',
            desc: 'Start serving delicious momos and watch your business steam ahead!'
        }, {
            step: 'Ongoing Support ',
            desc: 'Marketing, supply chain, and flavor updates – we’re with you every step.'
        }
    ]

    return (
        <section id="franchise">

            <Helmet>
                {/* Title */}
                <title>The Momo Lab Franchise | Start Your Own Momo Shop in Bangalore & Beyond</title>

                {/* Meta Description */}
                <meta
                    name="description"
                    content="Explore The Momo Lab franchise opportunities. Start your own momo shop in Bangalore or other cities. Join our growing family of momo lovers and entrepreneurs today!"
                />

                {/* Keywords */}
                <meta
                    name="keywords"
                    content="momo franchise Bangalore, The Momo Lab franchise, start momo shop India, food franchise Bangalore, street food franchise, fast food franchise opportunities"
                />

                {/* Author */}
                <meta name="author" content="The Momo Lab" />

                {/* Open Graph (Social Sharing) */}
                <meta property="og:title" content="The Momo Lab Franchise | Start Your Own Momo Shop" />
                <meta
                    property="og:description"
                    content="Looking to start a business? Explore The Momo Lab franchise program and open your momo shop in Bangalore and beyond."
                />
                <meta property="og:image" content="https://themomolab.in/assets/logo.png" />
                <meta property="og:url" content="https://themomolab.in/franchise" />
                <meta property="og:type" content="website" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="The Momo Lab Franchise | Start Your Own Momo Shop" />
                <meta
                    name="twitter:description"
                    content="Become a franchise partner with The Momo Lab. Start your momo journey today!"
                />
                <meta name="twitter:image" content="https://themomolab.in/assets/logo.png" />

                {/* Canonical URL */}
                <link rel="canonical" href="https://themomolab.in/franchise" />
            </Helmet>

            <div className="pt-32 pb-12">
                <div
                    className="h-[80vh] lg:h-[70vh] relative bg-cover bg-center rounded-xl"
                    style={{ backgroundImage: `url(${Bg})` }}
                >
                    <motion.div
                        className="w-full h-full bg-white/90 absolute top-0 left-0 flex flex-col justify-center items-center px-4"
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: 1 }}
                    >
                        <motion.h1
                            className="text-4xl text-red-700 csm-ft-primary text-center text-shadow-xl text-shadow-white"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        >
                            Turn Your Love for Momos into a Business!
                        </motion.h1>
                        <motion.p
                            className="mt-8 text-center csm-ft-secondary text-black px-4 md:px-16 lg:px-32 text-shadow-xl text-shadow-white"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                        >
                            Got a passion for delicious momos and a dream to run your own food
                            venture? The Momo Lab franchise program is your golden ticket to
                            steaming success!
                        </motion.p>
                    </motion.div>
                </div>
                <section className="grid md:grid-cols-2 gap-8 mb-12 px-4 md:px-8 mt-8">
                    <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 relative overflow-hidden">
                        <h2 className="text-2xl csm-ft-primary font-bold text-red-600 mb-4">
                            Why Join The Momo Lab?
                        </h2>
                        <ul className="list-disc list-inside text-black space-y-3 csm-ft-secondary">
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>
                                <span>
                                    <span className="font-medium text-yellow-700">
                                        Proven recipe for success
                                    </span>{" "}
                                    – just serve and shine!
                                </span>
                            </li>
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>{" "}
                                <span>
                                    <span className="font-medium text-yellow-700">
                                        Brand recognition
                                    </span>
                                    – people already love us.
                                </span>
                            </li>
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>{" "}
                                <span>
                                    <span className="font-medium text-yellow-700">
                                        Full support
                                    </span>
                                    – training, marketing, and secret momo magic.
                                </span>
                            </li>
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>{" "}
                                <span>
                                    <span className="font-medium text-yellow-700">
                                        Flexible models
                                    </span>{" "}
                                    – kiosk, cloud kitchen, or full store.
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Fun “What You Get” Section */}
                    <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 relative overflow-hidden">
                        <h2 className="text-2xl csm-ft-primary font-bold text-red-600 mb-4">
                            What You Get as a Franchisee
                        </h2>
                        <ul className="list-disc csm-ft-secondary list-inside text-gray-700 space-y-3">
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>
                                <span>Steamy momos & juicy profits.</span>
                            </li>
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>
                                <span>Marketing support – social media, events & flyers.</span>
                            </li>
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>
                                <span>
                                    Training with a smile – learn the art of happy customers.
                                </span>
                            </li>
                            <li className="flex items-start gap-2 text-shadow-lg text-shadow-white">
                                <span className="text-green-600">🥟</span>
                                <span>Exclusive menu options only for franchisees.</span>
                            </li>
                        </ul>
                    </div>
                </section>
                <section className="px-4 md:px-8 pt-8 pb-16" >
                    <h1 className="text-4xl text-red-700 csm-ft-primary text-center text-shadow-xl text-shadow-white">
                        How It Works
                    </h1>
                    <h3 className="text-2xl text-yellow-600 my-6 csm-ft-primary text-center text-shadow-xl text-shadow-white">
                        Easy as a Momo Bite
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-4" >
                        {
                            steps?.map((step, index) => {
                                return (
                                    <div key={index} className="flex gap-4" >
                                        <p className="p-3 h-fit px-5 text-white border-b-4 border-r-4 border-black transition-all duration-500 hover:scale-105 rounded-full csm-ft-primary text-xl bg-red-700 w-fit" >{index + 1}</p>
                                        <div>
                                            <h5 className="csm-ft-primary text-xl text-red-700 mt-3" >{step?.step}</h5>
                                            <p className="csm-ft-secondary my-4" >{step?.desc}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </section>
                <section className="bg-yellow-50 rounded-xl p-8 mb-4 relative overflow-hidden">
                    <h2 className="text-3xl font-bold text-red-600 mb-6 text-center csm-ft-primary">
                        Franchise Inquiry Form
                    </h2>
                    <p className="text-black/80 csm-ft-secondary text-center mb-12">
                        Fill out the form and our momo squad will get in touch faster than
                        our momos disappear from the steamer!
                    </p>
                    <form
                        id="franchise-form"
                        className="flex flex-col gap-4 max-w-2xl mx-auto"
                        onSubmit={handleSubmit}
                    >
                        <div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="bg-white p-3 border rounded-lg w-full focus:border-none focus:outline-none focus:ring-2 focus:ring-red-400"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={handleChange}
                                className="bg-white p-3 border rounded-lg w-full focus:border-none focus:outline-none focus:ring-2 focus:ring-red-400"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                className="bg-white p-3 border rounded-lg w-full focus:border-none focus:outline-none focus:ring-2 focus:ring-red-400"
                            />
                            {errors.phone && (
                                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="text"
                                name="city"
                                placeholder="City / Location"
                                value={formData.city}
                                onChange={handleChange}
                                className="bg-white p-3 border rounded-lg w-full focus:border-none focus:outline-none focus:ring-2 focus:ring-red-400"
                            />
                            {errors.city && (
                                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                            )}
                        </div>

                        <div>
                            <textarea
                                name="message"
                                placeholder="Your Message / Query"
                                rows={4}
                                value={formData.message}
                                onChange={handleChange}
                                className="bg-white p-3 border rounded-lg w-full focus:border-none focus:outline-none focus:ring-2 focus:ring-red-400"
                            ></textarea>
                            {errors.message && (
                                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                            )}
                        </div>

                        <button
                            className="inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
            rounded-2xl border-[4px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-102 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            type="submit"
                            disabled={submitting}
                        >
                            Submit Inquiry
                        </button>

                        {submitted && (
                            <p className="text-green-600 text-center font-semibold mt-4">
                                🎉 Your inquiry has been submitted! We'll get back to you soon.
                            </p>
                        )}
                    </form>
                </section>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 px-4 md:px-8">
                    <div className="w-full flex justify-center">
                        <motion.img
                            className="col-span-1 w-[70%] sm:w-[60%] rotate-y-180"
                            src={heyMomo}
                            alt="Feel Hungry Order now on The Momo Lab"
                            loading='lazy'
                            animate={{
                                rotateY: [180,180,180,180,180,180,180], // gentle left-hand shake
                                rotateZ:[5,0,5,0,5,0,5]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: "loop",
                                repeatDelay: 1, // pause 1 second after each shake
                                ease: "easeInOut",
                            }}
                        />
                    </div>
                    <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center ">
                        <h1 className="csm-ft-primary text-center text-3xl text-red-600">
                            Why wait to dream?
                        </h1>
                        <p className="text-center csm-ft-secondary text-lg my-4">
                            Join the momo movement today! Your future is looking tasty.”
                        </p>
                        <button
                            className="my-3 inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
                    rounded-[10px_10px_30px_30px] border-[4px] border-[#FF0] bg-red-700
                    transition-all duration-500 ease-in-out
                    hover:scale-105 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer"
                            onClick={() => {
                                const element = document.getElementById("franchise-form"); // replace with your id
                                if (element) {
                                    element.scrollIntoView({ behavior: "smooth" }); // scroll smoothly
                                }
                            }}
                        >
                            Become a Franchisee
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
