import React, { useEffect } from "react";
import Bg from '../../assets/momo-pattern.png'

const reviews = [
    {
        stars: 5,
        text: "The best momos I’ve had outside the Himalayas. Super fresh and flavorful!",
        author: "Ananya",
        location: "Indiranagar",
    },
    {
        stars: 5,
        text: "Love their Tandoori Momos. Always hot and perfectly spiced.",
        author: "Rohan",
        location: "Koramangala",
    },
    {
        stars: 4,
        text: "Late-night momo cravings solved! Fast delivery and amazing chutney.",
        author: "Megha",
        location: "Whitefield",
    },
];

export default function CustomerReviews() {

    const [current, setCurrent] = React.useState(0);

    // Auto-rotate every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % reviews.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const review = reviews[current];

    return (
        <section className="py-8 bg-red-50 bg-contain" style={{ backgroundImage: `url(${Bg})` }}>
            <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
                <h2 className="text-2xl lg:text-3xl my-3 font-bold csm-ft-secondary text-red-700 " >TESTIMONIALS</h2>
                <h2 className="text-3xl md:text-4xl font-bold csm-ft-primary leading-relaxed text-red-700 mb-12">
                    What <span className="text-yellow-600" >Bangalore</span> Loves About Us
                </h2>
            </div>
            <div className="flex justify-center px-4 lg:px-8" >
                <div className="min-w-full max-w-3xl bg-red-700 border-6 border-yellow-300 rounded-tr-4xl rounded-bl-4xl rounded-tl-[64px] rounded-br-[64px] p-8 transition-all duration-700">
                    {/* Stars */}
                    <div className="flex items-center justify-center gap-1 text-yellow-300 text-4xl mb-4">
                        {"★".repeat(review.stars)}
                    </div>

                    {/* Review Text */}
                    <p className="csm-ft-primary text-white text-xl text-center leading-relaxed mb-6">
                        “ {review.text} ”
                    </p>

                    {/* Author */}
                    <div className="text-right">
                        <p className="font-semibold text-yellow-300">– {review.author}</p>
                        <p className="text-sm text-white">{review.location}</p>
                    </div>
                </div>
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-2 mt-6">
                {reviews.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`h-3 w-3 rounded-full transition ${idx === current ? "bg-red-700" : "bg-gray-300"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}
