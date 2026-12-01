"use client";

import { useRef, useState } from "react";
import { CategoryCard } from "@/components/home/CategoryCard";
import {
  CATEGORY_CARD_GAP,
  CATEGORY_CARD_WIDTH,
  CATEGORY_CAROUSEL_VISIBLE,
} from "@/lib/config/category-carousel";
import { A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import type { Category } from "@/types/category";

interface CategoryCarouselProps {
  categories: Category[];
}

function syncCarouselNavState(
  swiper: SwiperInstance,
  setCanGoPrev: (value: boolean) => void,
  setCanGoNext: (value: boolean) => void,
) {
  setCanGoPrev(!swiper.isBeginning);
  setCanGoNext(!swiper.isEnd);
}

function CarouselChevron({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={
          direction === "prev"
            ? "M12.5 4.5 7 10l5.5 5.5"
            : "M7.5 4.5 13 10l-5.5 5.5"
        }
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CategoryCarousel({ categories }: CategoryCarouselProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);
  const showCarouselNav = categories.length > CATEGORY_CAROUSEL_VISIBLE;

  return (
    <div className="viola-category-carousel relative left-1/2 w-screen -translate-x-1/2">
      {showCarouselNav ? (
        <>
          <div
            className="viola-category-carousel__fade viola-category-carousel__fade--left"
            aria-hidden="true"
          />
          <div
            className="viola-category-carousel__fade viola-category-carousel__fade--right"
            aria-hidden="true"
          />
          <button
            type="button"
            className="viola-category-carousel__nav viola-category-carousel__nav--prev"
            aria-label="Previous category"
            disabled={!canGoPrev}
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <CarouselChevron direction="prev" />
          </button>
          <button
            type="button"
            className="viola-category-carousel__nav viola-category-carousel__nav--next"
            aria-label="Next category"
            disabled={!canGoNext}
            onClick={() => swiperRef.current?.slideNext()}
          >
            <CarouselChevron direction="next" />
          </button>
        </>
      ) : null}

      <Swiper
        modules={[A11y]}
        loop={false}
        rewind={false}
        slidesOffsetBefore={0}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncCarouselNavState(swiper, setCanGoPrev, setCanGoNext);
        }}
        onSlideChange={(swiper) => {
          syncCarouselNavState(swiper, setCanGoPrev, setCanGoNext);
        }}
        onResize={(swiper) => {
          syncCarouselNavState(swiper, setCanGoPrev, setCanGoNext);
        }}
        slidesPerView="auto"
        slidesPerGroup={1}
        spaceBetween={CATEGORY_CARD_GAP}
        grabCursor
        resistance
        resistanceRatio={0.85}
        a11y={{
          prevSlideMessage: "Previous category",
          nextSlideMessage: "Next category",
        }}
        aria-label="Signature collection categories"
      >
        {categories.map((category) => (
          <SwiperSlide
            key={category.id}
            style={{ width: CATEGORY_CARD_WIDTH }}
            className="!h-auto"
          >
            <CategoryCard category={category} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
