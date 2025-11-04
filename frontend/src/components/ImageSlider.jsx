import React, { useState } from 'react';

const ImageSlider = ({ images }) => {
  const [index, setIndex] = useState(0);

  if (!images || images.length === 0) {
    return null; // or placeholder image
  }

  const prevSlide = () => {
    setIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const nextSlide = () => {
    setIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="relative w-full h-48 overflow-hidden rounded">
      <img
        src={images[index]}
        alt={`slide-${index}`}
        className="w-full h-48 object-cover"
      />

      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-2 bg-gray-800 bg-opacity-50 text-white rounded-full p-1 transform -translate-y-1/2 hover:bg-opacity-75"
            aria-label="Previous Image"
          >
            &#10094;
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-2 bg-gray-800 bg-opacity-50 text-white rounded-full p-1 transform -translate-y-1/2 hover:bg-opacity-75"
            aria-label="Next Image"
          >
            &#10095;
          </button>
        </>
      )}
    </div>
  );
};

export default ImageSlider;
