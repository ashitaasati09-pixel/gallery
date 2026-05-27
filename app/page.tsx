"use client";

import { useState } from "react";

export default function Gallery() {
  const images = Array.from({ length: 20 }, (_, i) => ({
    small: `/images/small/${i + 1}.jpg`,
    large: `/images/large/${i + 1}.jpg`,
  }));

  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const closeModal = () => setCurrentIndex(null);

  const nextImage = () => {
    if (currentIndex !== null) {
      setCurrentIndex((currentIndex + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (currentIndex !== null) {
      setCurrentIndex(
        (currentIndex - 1 + images.length) % images.length
      );
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>✨ Modern Photo Gallery</h1>

      <div className="gallery">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.small}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>

      {currentIndex !== null && (
        <div className="modal">
          <button className="close" onClick={closeModal}>
            ×
          </button>

          <img
            src={images[currentIndex].large}
            className="modal-img"
          />

          <button className="prev" onClick={prevImage}>
            ❮
          </button>

          <button className="next" onClick={nextImage}>
            ❯
          </button>
        </div>
      )}

      <style jsx>{`
        h1 {
          color: #1f2937;
          margin-bottom: 20px;
        }

        .gallery {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          width: 90%;
          margin: auto;
        }

        .gallery img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          cursor: pointer;
          border-radius: 18px;
          transition: 0.4s;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .gallery img:hover {
          transform: scale(1.07);
        }

        .modal {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .modal-img {
          max-width: 75%;
          max-height: 75%;
          border-radius: 15px;
        }

        .close,
        .prev,
        .next {
          position: absolute;
          background: rgba(255, 255, 255, 0.8);
          border: none;
          border-radius: 50%;
          width: 45px;
          height: 45px;
          font-size: 22px;
          cursor: pointer;
        }

        .close {
          top: 20px;
          right: 30px;
        }

        .prev {
          left: 30px;
          top: 50%;
          transform: translateY(-50%);
        }

        .next {
          right: 30px;
          top: 50%;
          transform: translateY(-50%);
        }

        @media (max-width: 900px) {
          .gallery {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 600px) {
          .gallery {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}