import React, { use, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";
import banner4 from "../assets/images/banner4.png";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";

const Hero = () => {
  const { user } = use(AuthContext);
  const swiperRef = useRef(null);

  const slides = [
    {
      image: banner1,
      title:
        "Zap Through Electricity, Gas, Water & Internet Bills—Fast & Easy !",
      desc: "An all-in-one digital hub for all your utility needs. Say goodbye to the hassle of managing multiple accounts and bills. With our platform, you can pay all your utility bills in one place, saving time and effort.",
    },
    {
      image: banner2,
      title: "One Platform, All Utilities—Simplified Payments!",
      desc: "Pay bills with confidence and ease, all in one place. No more juggling between different platforms or missing due dates. Our service provides seamless integration for utilities like electricity, water, gas, and internet, ensuring you never miss a payment again.",
    },
    {
      image: banner3,
      title: "Seamless Billing. Total Control.",
      desc: "Track, manage, and pay bills—hassle-free. Our platform allows you to easily monitor your utility usage and payments. Get real-time updates and notifications to stay on top of your expenses, giving you complete control over your monthly budget.",
    },
    {
      image: banner4,
      title: "Effortless Bill Payments Anytime, Anywhere",
      desc: "With our easy-to-use platform, paying bills has never been more convenient. Whether you’re at home, at work, or on the go, simply log in and take care of your bills in minutes. Enjoy the freedom of managing your utility payments from anywhere at any time.",
    },
  ];

  return (
    <div
      className="mb-16 w-11/12 mx-auto"
      onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay?.start()}
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        slidesPerGroup={1}
        speed={1000}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[80vh] rounded-2xl overflow-hidden">
              <img
                src={slide.image}
                alt={`Slide ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/10 to-black/60 z-10" />
              <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white text-center space-y-4 px-4 sm:px-8 py-12">
                <h2 className="text-xl sm:text-3xl md:text-4xl font-bold max-w-[90%] leading-tight">
                  {slide.title}
                </h2>
                <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-[85%]">
                  {slide.desc}
                </p>

                {user ? (
                  ""
                ) : (
                  <Link
                   to='/auth/register'
                    aria-label="Get Started"
                    className="relative inline-flex items-center justify-center px-10 py-4 overflow-hidden font-mono font-medium tracking-tighter text-white bg-gray-800 rounded-lg group"
                  >
                    <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-green-500 rounded-full group-hover:w-56 group-hover:h-56"></span>
                    <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-700"></span>
                    <span className="relative z-10">Get Started</span>
                  </Link>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;
