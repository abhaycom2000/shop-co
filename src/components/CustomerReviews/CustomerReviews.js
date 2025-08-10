import React, { useEffect, useState } from 'react';

const reviews = [
    {
        text:
            'Our experience with your service has been exceptional. The platform provided us with a seamless hiring process, from posting job openings to finding the perfect candidate.',
        name: 'John Smith',
        title: 'Senior HR Manager at Zendesk',
    },
    {
        text:
            'Amazing product! It helped us increase our sales by 30% in just two months. Highly recommended for any business looking to grow.',
        name: 'Emily Johnson',
        title: 'Owner at BoutiqueX',
    },
    {
        text:
            'Customer support was quick and resolved my issue within minutes. The platform is intuitive and easy to use.',
        name: 'Michael Lee',
        title: 'E-commerce Manager at ShopEase',
    },
    {
        text:
            'I love the design and features. It makes managing my online store a breeze. Will definitely continue using this service!',
        name: 'Sophia Martinez',
        title: 'Founder at Trendy Finds',
    },
    {
        text:
            'The analytics dashboard gives us valuable insights into our customers. It’s a game changer for our marketing team.',
        name: 'David Kim',
        title: 'Marketing Lead at UrbanStyle',
    },
];

export default function CustomerReviews() {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
        }, 3000); 
        return () => clearInterval(interval);
    }, []);

    const prevReview = () => {
        setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    };
    const nextReview = () => {
        setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white">
            <h1 className="text-5xl font-extrabold text-center mb-8 tracking-tight">
                OUR HAPPY CUSTOMERS
            </h1>
            <div className=" w-full max-w-2xl px-6">
                {/* Carousel Slide */}
                <div className="transition-all duration-700 ease-in-out bg-[#f0eeee] rounded-tl-[80px] rounded-br-[80px] p-10 flex flex-col items-center shadow-md min-h-[320px]">
                    <p className="text-lg text-center text-gray-800 mb-8">
                        {reviews[current].text}
                    </p>
                    <div className="mt-4 text-center">
                        <span className="block text-xl font-bold text-gray-900 mb-2">
                            {reviews[current].name}
                        </span>
                        <span className="block text-base text-gray-500">
                            {reviews[current].title}
                        </span>
                    </div>
                </div>
                {/* Carousel Indicators */}
                <div className="flex justify-center items-center gap-2 mt-6">
                    {reviews.map((_, idx) => (
                        <button
                            key={idx}
                            className={`w-3 h-3 rounded-full transition-all duration-300 border border-blue-300 ${current === idx ? 'bg-blue-700 scale-125' : 'bg-blue-200'}`}
                            onClick={() => setCurrent(idx)}
                            aria-label={`Go to review ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
