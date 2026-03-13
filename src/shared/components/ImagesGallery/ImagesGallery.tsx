import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./ImagesGallery.module.css";
import "./ImagesGallery.css";

const ImagesGallery = (props) => {
  const { imagesArray } = props;

  return (
    <div className={styles["image-slider"]}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper"
      >
        {imagesArray.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className={styles["image"]}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImagesGallery;
