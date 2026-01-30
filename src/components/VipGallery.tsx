'use client';

import { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

const GALLERY_IMAGES = [
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM.jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (1).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (2).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (3).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (4).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (5).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (6).jpeg',
  '/images/WhatsApp Image 2026-01-29 at 1.17.47 PM (7).jpeg',
];

export function VipGallery() {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!swiperRef.current) return;
    const swiperInstance = new Swiper(swiperRef.current, {
      modules: [Navigation, Pagination],
      loop: true,
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
    return () => swiperInstance.destroy();
  }, []);

  return (
    <div className="swiper vip-gallery-slider" ref={swiperRef}>
      <div className="swiper-wrapper">
        {GALLERY_IMAGES.map((src, i) => (
          <div className="swiper-slide" key={i}>
            <img src={src} alt={`Partner ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
      <div className="swiper-pagination" />
      <div className="swiper-button-prev" />
      <div className="swiper-button-next" />
    </div>
  );
}
