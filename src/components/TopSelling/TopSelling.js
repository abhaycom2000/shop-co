
import React from "react";

const products = [
  {
    id: 1,
    title: "Gradient Graphic T-shirt",
    image: "https://d29lkp7s2wd4pq.cloudfront.net/full/Mens-Green-White-Stripe-Cotton-Half-Sleeve-Shirt-46657.jpg",
    rating: 4.5,
    price: 30,
  },
  {
    id: 2,
    title: "Gradient Graphic T-shirt",
    image: "https://d29lkp7s2wd4pq.cloudfront.net/full/Mens-Green-White-Stripe-Cotton-Half-Sleeve-Shirt-46657.jpg",
    rating: 4.5,
    price: 30,
  },
  {
    id: 3,
    title: "Gradient Graphic T-shirt",
    image: "https://d29lkp7s2wd4pq.cloudfront.net/full/Mens-Green-White-Stripe-Cotton-Half-Sleeve-Shirt-46657.jpg",
    rating: 4.5,
    price: 30,
  },
  {
    id: 4,
    title: "Gradient Graphic T-shirt",
    image: "https://d29lkp7s2wd4pq.cloudfront.net/full/Mens-Green-White-Stripe-Cotton-Half-Sleeve-Shirt-46657.jpg",
    rating: 4.5,
    price: 30,
  },
];

const TopSelling = () => (
  <section id="top-selling" className="py-12 px-4 bg-white">
    <h2 className="text-4xl font-extrabold text-center mb-10 tracking-tight">TOP SELLING</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 justify-items-center">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-[rgb(242,240,241)] rounded-2xl shadow p-6 flex flex-col items-center w-full max-w-xs"
        >
          <div className="rounded-xl p-4 mb-4 w-full flex justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="h-48 object-contain"
            />
          </div>
          <h3 className="font-semibold text-lg text-center mb-2">{product.title}</h3>
          <div className="flex items-center mb-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill={i < Math.round(product.rating) ? "#FFD700" : "#E5E7EB"}
                className="w-5 h-5"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.393c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.966z" />
              </svg>
            ))}
            <span className="ml-2 text-sm font-medium text-gray-700">{product.rating}/5</span>
          </div>
          <div className="text-xl font-bold text-gray-900">₹ {product.price}</div>
        </div>
      ))}
    </div>
  </section>
);

export default TopSelling;
