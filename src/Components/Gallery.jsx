import React from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import './CSS/Gallery.css'
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

export default function Gallery() {
  return (
    <>
      <div className='gallery-header'>
        <p>Luxury Hotel Experience</p>
        <h1>Interior Gallery</h1>
      </div>

      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 2,
          slideShadows: false,
        }}
        pagination={{ clickable: true }}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      >
        {[1,2,3,4,5,6,7,8,9].map((img, i) => (

          <SwiperSlide key={i}>
            <img src={`/Images/${img}.jpg`} />
          </SwiperSlide>
          
        ))}
      </Swiper>
    </>
  );
}
