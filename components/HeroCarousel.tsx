"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    id: 1,
    image: "/images/banner1.png",
    title: "YOU SHOP. WE DELIVER.",
    subtitle: "Enjoy seamless shopping at Imaara Mall.",
  },
  {
    id: 2,
    image: "/images/banner2.jpg",
    title: "DISCOVER LUXURY",
    subtitle: "Explore premium brands and experiences.",
  },
  {
    id: 3,
    image: "/images/banner3.jpg",
    title: "ENTERTAINMENT REDEFINED",
    subtitle: "Cinema, dining, and unforgettable moments.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000); // change every 5s

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      (prev + 1) % slides.length
    );
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt="slide"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white">
            <p className="uppercase text-sm tracking-widest mb-4">
              Event
            </p>

            <h1 className="text-4xl md:text-6xl font-light mb-6">
              {slide.title}
            </h1>

            <p className="max-w-lg mb-6">
              {slide.subtitle}
            </p>

            <button className="border px-6 py-3 w-fit hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-white text-3xl z-20"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-white text-3xl z-20"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === current ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>

    </section>
  );
}