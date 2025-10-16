import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import './Main.css';

// import required modules
import { Navigation } from 'swiper/modules';

export default function Main() {
  const [activeSlide, setActiveSlide] = useState(0);
  const handleSlideChange = (swiper) => {
    setActiveSlide(swiper.activeIndex);
  };
  return (
    <>
      <div className='swiper_container'>
        <Swiper
          // direction='rtr'
          navigation={true}
          pagination={true}
          mousewheel={true}
          keyboard={true}
          slidesPerView={3}
          centeredSlides={true}
          spaceBetween={30}
          grabCursor={true}
          modules={[Navigation]}
          className="mySwiper"
          onSlideChange={handleSlideChange}
          onInit={handleSlideChange} // Устанавливаем активный слайд при инициализации
        >
          <SwiperSlide className={activeSlide === 0 ? 'active-slide' : ''}>Slide 1</SwiperSlide>
          <SwiperSlide className={activeSlide === 1 ? 'active-slide' : ''}>Slide 2</SwiperSlide>
          <SwiperSlide className={activeSlide === 2 ? 'active-slide' : ''}>Slide 3</SwiperSlide>
          <SwiperSlide className={activeSlide === 3 ? 'active-slide' : ''}>Slide 4</SwiperSlide>
          <SwiperSlide className={activeSlide === 4 ? 'active-slide' : ''}>Slide 5</SwiperSlide>
          <SwiperSlide className={activeSlide === 5 ? 'active-slide' : ''}>Slide 6</SwiperSlide>
          <SwiperSlide className={activeSlide === 6 ? 'active-slide' : ''}>Slide 7</SwiperSlide>
          <SwiperSlide className={activeSlide === 7 ? 'active-slide' : ''}>Slide 8</SwiperSlide>
          <SwiperSlide className={activeSlide === 8 ? 'active-slide' : ''}>Slide 9</SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}
