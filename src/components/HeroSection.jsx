import { useState, useEffect } from "react";

function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const mapImages = [
    "https://cdnbbsr.s3waas.gov.in/s38208974663db80265e9bfe7b222dcb18/uploads/2025/02/202502281758073689.jpg",
    "https://cdnbbsr.s3waas.gov.in/s38208974663db80265e9bfe7b222dcb18/uploads/2025/04/202504031502956028.jpeg",
    "https://cdnbbsr.s3waas.gov.in/s38208974663db80265e9bfe7b222dcb18/uploads/2025/04/202504031148974553.jpeg",
    "https://cdnbbsr.s3waas.gov.in/s38208974663db80265e9bfe7b222dcb18/uploads/2025/04/202504031333201201.jpeg",
    "https://cdnbbsr.s3waas.gov.in/s38208974663db80265e9bfe7b222dcb18/uploads/2025/04/202504031393322667.jpeg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mapImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [mapImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mapImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + mapImages.length) % mapImages.length);
  };

  return (
    <section className="hero-section" id="home">
      <div className="container-fluid p-0">
        <div className="hero-map-full">
          <div className="slider-container">
            <div
              className="slider-wrapper"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {mapImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Slide ${index + 1}`}
                  className="slider-image"
                />
              ))}
            </div>

            <button className="slider-arrow prev" onClick={prevSlide}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="slider-arrow next" onClick={nextSlide}>
              <i className="fas fa-chevron-right"></i>
            </button>

            <div className="slider-controls">
              {mapImages.map((_, index) => (
                <button
                  key={index}
                  className={`slider-dot ${index === currentSlide ? "active" : ""}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
