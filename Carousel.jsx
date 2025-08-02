import { useState } from "react";

export default function Carousel({ images }) {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((current + 1) % images.length);
  const prevSlide = () => setCurrent((current - 1 + images.length) % images.length);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <img src={images[current]} alt="handmade product" className="rounded-xl shadow-lg" />
      <button onClick={prevSlide} className="absolute left-0 top-1/2 bg-white p-2 rounded-full shadow">◀</button>
      <button onClick={nextSlide} className="absolute right-0 top-1/2 bg-white p-2 rounded-full shadow">▶</button>
    </div>
  );
}
// The Carousel component displays a series of images with next and previous buttons to navigate through them.