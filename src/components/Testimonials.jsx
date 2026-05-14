import React from "react";
import { Star } from "lucide-react";

const testimonialsData = [
    {
        id: 1,
        name: "vikram singh",
        country: "Delhi",
        review:
            "Exceptional freshness and premium packaging quality. The litchis arrived perfectly fresh and exceeded our expectations.",
    },
    {
        id: 2,
        name: "Sanya malhotra",
        country: "Gujrat",

        review:
            "Reliable export services with excellent communication and timely delivery. Truly trusted global suppliers.",
    },
    {
        id: 3,
        name: "Ankit sharma",
        country: "Mumbai",

        review:
            "The sweetness and quality of the litchis were outstanding. Our customers absolutely loved the product.",
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="w-full bg-gradient-to-b from-black via-gray-950 to-black py-20 px-6 md:px-16 overflow-hidden">

            {/* Heading */}
            <div className="text-center max-w-3xl mx-auto">
                <p className="text-yellow-400 uppercase tracking-[5px] font-semibold mb-4">
                    Testimonials
                </p>

                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                    What Our Global <br />
                    <span className="text-red-400">Clients Say</span>
                </h1>

                <p className="text-gray-400 text-lg mt-6 leading-relaxed">
                    Trusted by international buyers for premium quality,
                    freshness, and reliable export services 🍒
                </p>
            </div>

            {/* Testimonial Cards */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                {testimonialsData.map((item) => (
                    <div
                        key={item.id}
                        className="relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-red-500/10 hover:-translate-y-2 transition duration-500 overflow-hidden"
                    >
                        {/* Glow Effect */}
                        <div className="absolute -top-10 -right-10 w-36 h-36 bg-red-500/10 blur-3xl rounded-full"></div>

                        {/* Stars */}
                        <div className="flex items-center gap-1 mb-6 text-yellow-400">
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                        </div>

                        {/* Review */}
                        <p className="text-gray-300 leading-relaxed text-lg">
                            “{item.review}”
                        </p>

                        {/* User */}
                        <div className="flex items-center gap-4 mt-8">

                           

                            <div>
                                <h3 className="text-white text-xl font-semibold">
                                    {item.name}
                                </h3>

                                <p className="text-gray-400 text-sm">
                                    {item.country}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;