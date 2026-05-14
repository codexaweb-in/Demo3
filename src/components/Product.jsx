import React from "react";
import litchi from "../assets/aboutimg.jpg"

const products = [
    {
        id: 1,
        name: "Fresh Premium Litchi",
        image:litchi,
        desc: "Naturally sweet and juicy farm fresh litchis carefully selected for export quality.",
        price: "Export Quality",
    },
    

];

const Product = () => {
    return (
        <section id="product" className="w-full bg-gradient-to-b from-black via-gray-950 to-black py-20 px-6 md:px-16">

            {/* Heading */}
            <div className="text-center max-w-3xl mx-auto">
                <p className="text-yellow-400 uppercase tracking-[5px] font-semibold mb-4">
                    Our Products
                </p>

                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                    Freshly Harvested <br />
                    <span className="text-red-400">Premium Litchis</span>
                </h1>

                <p className="text-gray-400 text-lg mt-6 leading-relaxed">
                    Export-quality litchis packed with freshness, sweetness,
                    and premium farm-grown care 🍒
                </p>
            </div>

            {/* Product Cards */}
            <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
                {products.map((item) => (
                    <div
                        key={item.id}
                        className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-3 transition duration-500"
                    >
                        {/* Image */}
                        <div className="overflow-hidden h-[320px]">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-7">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-white">
                                    {item.name}
                                </h2>

                                <span className="bg-red-500/20 text-red-400 text-sm px-4 py-1 rounded-full border border-red-400/20">
                                    {item.price}
                                </span>
                            </div>

                            <p className="text-gray-400 leading-relaxed">
                                {item.desc}
                            </p>

                            
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Product;