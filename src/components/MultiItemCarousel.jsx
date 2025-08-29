import React, { useRef, useEffect } from 'react';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import '../assets/css/MultiItemCarousel.css';

const images = [
    'https://cdnbbsr.s3waas.gov.in/s3565030e1fce4e481f9823a7de3b8a047/uploads/2019/04/2019041050.png',
    'https://cdnbbsr.s3waas.gov.in/s3565030e1fce4e481f9823a7de3b8a047/uploads/2019/03/2019032259.png',
    'https://cdnbbsr.s3waas.gov.in/s3565030e1fce4e481f9823a7de3b8a047/uploads/2019/03/2019032251.png',
    'https://cdnbbsr.s3waas.gov.in/s3565030e1fce4e481f9823a7de3b8a047/uploads/2019/05/2019052222.png',
    'https://cdnbbsr.s3waas.gov.in/s3565030e1fce4e481f9823a7de3b8a047/uploads/2019/05/2019052265.png',
    'https://cdnbbsr.s3waas.gov.in/s3565030e1fce4e481f9823a7de3b8a047/uploads/2019/03/2019032217.png',
];

const MultiItemCarousel = () => {
    const carouselRef = useRef();

    const scroll = (direction = 'right') => {
        const container = carouselRef.current;
        const scrollAmount = container.offsetWidth / 5;

        if (direction === 'left') {
            container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }

        // Loop effect
        setTimeout(() => {
            const maxScrollLeft = container.scrollWidth - container.clientWidth;
            if (container.scrollLeft >= maxScrollLeft - 5) {
                container.scrollTo({ left: 0, behavior: 'smooth' });
            }
        }, 600); // Wait after scroll to check end
    };

    useEffect(() => {
        const interval = setInterval(() => {
            scroll('right');
        }, 3000); // Auto scroll every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (

        <div className="container py-5">
            <div className="position-relative">
                <button className="custom-carousel-btn left" onClick={() => scroll('left')}>
                    <ArrowBackIosNewIcon fontSize="medium" />
                </button>
                <div className="carousel-scroll-container" ref={carouselRef}>
                    {images.map((src, index) => (
                        <div className="carousel-item-box" key={index}>
                            <img src={src} alt={`img-${index}`} className="img-fluid" />
                        </div>
                    ))}
                </div>
                <button className="custom-carousel-btn right" onClick={() => scroll('right')}>
                    <ArrowForwardIosIcon fontSize="medium" />
                </button>
            </div>
        </div>

    );
};

export default MultiItemCarousel;
