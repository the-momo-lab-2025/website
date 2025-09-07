import React from "react";
import Bg from "../assets/momo-pattern.png";

import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

const ContactUs = () => {

  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    const element = document.getElementById("contact"); // replace with your id
    if (element) {
      element.scrollIntoView({ behavior: "smooth" }); // scroll smoothly
    }
  }, []); // runs once when component mounts

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = React.useState({});

  const validate = () => {
    const newErrors = {};

    // Name validation: letters and spaces only
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      newErrors.name = "Name can only contain letters and spaces";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message should be at least 10 characters";
    }

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  async function sendData() {
    setSubmitting(true)
    const formUrl =
      `${import.meta.env.VITE_CONTACT_FORM_URL}/formResponse`;

    const params = new URLSearchParams();
    params.append(import.meta.env.VITE_CONTACT_FORM_NAME_ID, formData.name);
    params.append(import.meta.env.VITE_CONTACT_FORM_EMAIL_ID, formData.email);
    params.append(import.meta.env.VITE_CONTACT_FORM_MESSAGE_ID, formData.message);

    try {
      await fetch(formUrl, {
        method: "POST",
        body: params,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        mode: "no-cors", // 👈 important for frontend
      });
      setFormData({ name: "", email: "", message: "" });
      setSubmitting(false)
    } catch (err) {
      console.error(err);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(false)
      await sendData()
      setSubmitted(true);
      setFormData({ name: "", email: "", orderId: "", message: "" });
      setErrors({});
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact">

      <Helmet>
        {/* Title */}
        <title>Contact The Momo Lab | Customer Support & Feedback</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Get in touch with The Momo Lab. Have questions, feedback, or franchise inquiries? Reach out to our team and we’ll get back faster than a steaming momo disappears!"
        />

        {/* Keywords */}
        <meta
          name="keywords"
          content="Contact The Momo Lab, momo customer support Bangalore, momo feedback, The Momo Lab inquiries, order support momos"
        />

        {/* Author */}
        <meta name="author" content="The Momo Lab" />

        {/* Open Graph (Social Sharing) */}
        <meta property="og:title" content="Contact The Momo Lab | Customer Support & Feedback" />
        <meta
          property="og:description"
          content="Want to talk to us? Drop your feedback, franchise inquiry, or order support request here at The Momo Lab."
        />
        <meta property="og:image" content="https://themomolab.in/assets/logo.png" />
        <meta property="og:url" content="https://themomolab.in/contact" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact The Momo Lab | Customer Support & Feedback" />
        <meta
          name="twitter:description"
          content="We love hearing from momo lovers! Reach out for feedback, inquiries, or just to say hi."
        />
        <meta name="twitter:image" content="https://themomolab.in/assets/logo.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://themomolab.in/contact" />
      </Helmet>

      <div className="pt-32 pb-12">
        <div
          className="h-[80vh] lg:h-[70vh] relative bg-contain bg-center rounded-xl"
          style={{ backgroundImage: `url(${Bg})` }}
        >
          <motion.div
            className="w-full h-full bg-white/20 absolute top-0 left-0 flex flex-col justify-center items-center px-4"
            initial={{ opacity:0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              className="text-4xl text-red-700 csm-ft-primary text-center text-shadow-xl text-shadow-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              Hey Momo Lover!
            </motion.h1>

            <motion.h3
              className="text-2xl text-yellow-600 my-6 csm-ft-primary text-center text-shadow-xl text-shadow-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            >
              Got Something to Say?
            </motion.h3>

            <motion.p
              className="text-center csm-ft-secondary text-black px-4 md:px-16 lg:px-32 text-shadow-xl text-shadow-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
            >
              Questions, love letters about our momos, or just want to chat? We’re all ears… and dumplings.
            </motion.p>
          </motion.div>
        </div>

        {/* Contact Info Section */}
        <section className="grid md:grid-cols-2 gap-8 mb-12 mt-8 px-4 md:px-8">
          {/* Email & Phone */}
          <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 relative overflow-hidden">
            <h2 className="text-2xl font-bold text-red-600 mb-4 csm-ft-primary">
              Shoot Us a Message
            </h2>
            <p className="text-gray-700 csm-ft-secondary mb-2">
              Got a burning question? Or a genius idea for a new momo flavor?
              Don’t keep it to yourself!
            </p>
            <p className="font-medium csm-ft-secondary my-3">
              Email:{" "}
              <a
                href="mailto:themomolab2021@gmail.com"
                className="text-red-500 hover:underline"
              >
                themomolab2021@gmail.com
              </a>
            </p>
            <p className="font-medium csm-ft-secondary my-3">
              Phone:{" "}
              <a
                href="tel:+918050646415"
                className="text-red-500 hover:underline"
              >
                +91 80506 46415
              </a>
            </p>
            <p className="mt-2 text-gray-800 text-sm italic csm-ft-secondary">
              Text us – we respond faster than our momos disappear from the
              steamer!
            </p>
          </div>

          {/* Feedback Form */}
          <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 relative overflow-hidden">
            <h2 className="text-2xl font-bold text-red-600 mb-4 csm-ft-primary">
              Send Some Momo Love ❤️
            </h2>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`p-3 border rounded-lg w-full focus:outline-none focus:ring-2 ${errors.name
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-red-400"
                    }`}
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
                  className={`p-3 border rounded-lg w-full focus:outline-none focus:ring-2 ${errors.email
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-red-400"
                    }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`p-3 border rounded-lg w-full focus:outline-none focus:ring-2 ${errors.message
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-red-400"
                    }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <button
                className="inline-flex py-2 px-8 csm-ft-secondary text-white font-medium justify-center items-center gap-[10px] 
            rounded-2xl border-[4px] border-[#FF0] bg-red-700
            transition-all duration-500 ease-in-out
            hover:scale-102 hover:bg-[#c00] hover:shadow-md hover:shadow-yellow-400/50 cursor-pointer  disabled:opacity-50 disabled:cursor-not-allowed"
                type='submit'
                disabled={submitting}
              >
                Submit
              </button>
            </form>
            {submitted && (
              <p className="text-green-600 text-center font-semibold mt-4">
                🎉 Your inquiry has been submitted! We'll get back to you soon.
              </p>
            )}
          </div>
        </section>

        {/* Social Section */}
        <section className="text-center mb-12 pt-8 px-4 md:px-8">
          <h2 className="text-3xl font-bold text-red-600 mb-4 csm-ft-primary">
            Let’s Hang Out Online
          </h2>
          <p className="text-gray-700 mb-4 csm-ft-secondary">
            Follow the momo madness, behind-the-scenes chaos, and drool-worthy
            pics.
          </p>
          <div className="flex justify-center gap-6 text-xl">
            <a
              href="https://www.instagram.com/themomolab.in"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-500 transition-colors csm-ft-secondary"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/TML.Themomolab/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition-colors csm-ft-secondary"
            >
              Facebook
            </a>
          </div>
        </section>
      </div>
    </section>
  );
};

export default ContactUs;
