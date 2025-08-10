
import React, { useState } from "react";

const products = [
    {
        id: 1,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
    {
        id: 2,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
    {
        id: 3,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
    {
        id: 4,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
    {
        id: 5,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg", // Replace with actual image path
        rating: 4.5,
        price: 30,
    },
    {
        id: 6,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
    {
        id: 7,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
    {
        id: 8,
        name: "Gradient Graphic T-shirt",
        image: "https://i.pinimg.com/736x/62/98/b0/6298b026a65cf80bcf9dce061e9b79c9.jpg",
        rating: 4.5,
        price: 30,
    },
];

const NewArrivals = () => {
    const [showAll, setShowAll] = useState(false);
    const visibleProducts = showAll ? products : products.slice(0, 4);
    return (
        <section id="new-arrivals" className="py-16 px-4 bg-white">
            <h2 className="text-4xl font-extrabold text-center mb-12 tracking-tight">NEW ARRIVALS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 justify-items-center">
                {visibleProducts.map((product) => (
                    <div
                        key={product.id}
                        className="bg-[rgb(242,240,241)] rounded-2xl p-8 flex flex-col items-center w-full max-w-xs shadow"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="mb-6 w-60 h-60 object-contain rounded-xl bg-[rgb(242,240,241)]"
                        />
                        <h3 className="text-lg font-semibold mb-2 text-center">{product.name}</h3>
                        <div className="flex items-center mb-2">
                            <span className="flex text-yellow-400 mr-2">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill={i < Math.round(product.rating) ? "currentColor" : "none"}
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 17.75l-6.172 3.245 1.179-6.88L2 9.755l6.908-1.004L12 2.75l3.092 6.001L22 9.755l-5.007 4.36 1.179 6.88z"
                                        />
                                    </svg>
                                ))}
                            </span>
                            <span className="text-gray-700 font-medium">{product.rating}/ 5</span>
                        </div>
                        <div className="text-xl font-bold text-gray-900 mb-2 ">₹ {product.price}</div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-12">
                {!showAll && (
                    <button
                        className="bg-white border border-gray-200 rounded-full px-8 py-3 text-lg font-medium shadow hover:bg-gray-100 transition"
                        onClick={() => setShowAll(true)}
                    >
                        View All
                    </button>
                )}
            </div>
        </section>
    );
};

export default NewArrivals;
