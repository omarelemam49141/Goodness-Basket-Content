'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

const IMAGES = [
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM.jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (1).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (2).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (3).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (4).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (5).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (6).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (7).jpeg',
];

export default function Gallery() {
  return (
    <Swiper
      modules={[Pagination, Navigation]}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      pagination={{ clickable: true }}
      navigation
      className="vip-gallery-slider"
    >
      {IMAGES.map((src, i) => (
        <SwiperSlide key={src}>
          <img src={src} alt={`Partner ${i + 1}`} loading="lazy" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
