import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Carousel = () => {
    return (
        <div className="h-[200px] bg-white">
            <Swiper
                loop={true}
                spaceBetween={0}
                navigation={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                modules={[Navigation, Autoplay]}
                className="w-full h-full"
            >
                 <SwiperSlide>
          <img className="object-fill w-full  h-full" 
          src={"../images/banner1.jpeg"} alt="Carousel POR" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="object-fill w-full  h-full" 
          src={"../images/banner2.jpeg"} alt="Carousel POR" />
        </SwiperSlide>
        <SwiperSlide className="bg-black">
          <video controls muted="muted">
            <source src={"../images/carousel_vid.mp4"} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide> 
          <img className="object-fill w-full  h-full" 
          src={"../images/banner4.jpeg"} alt="Carousel POR" />
        </SwiperSlide>
        <SwiperSlide>
          <img className="object-fill w-full h-full" 
          src={"../images/banner5.jpeg"} alt="Carousel POR" />
        </SwiperSlide>
            </Swiper>
            <div className="h-[50%] bg-gradient-to-b from-stone-700" />
        </div>
        
    )
}

export default Carousel;