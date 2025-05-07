import React, { use, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";

const Hero = () => {
  const { user } = use(AuthContext);
  const swiperRef = useRef(null);

  const slides = [
    {
      id: 1,
      image: "/banner1r.png", // Correct path to images in the public folder
      title:
        "Zap Through Electricity, Gas, Water & Internet Bills—Fast & Easy !",
      desc: "An all-in-one digital hub for all your utility needs. Say goodbye to the hassle of managing multiple accounts and bills. With our platform, you can pay all your utility bills in one place, saving time and effort.",
    },
    {
      id: 2,
      image: "/banner2r.png", // Correct path to images in the public folder
      title: "One Platform, All Utilities—Simplified Payments!",
      desc: "Pay bills with confidence and ease, all in one place. No more juggling between different platforms or missing due dates. Our service provides seamless integration for utilities like electricity, water, gas, and internet, ensuring you never miss a payment again.",
    },
    {
      id: 3,
      image: "/banner3r.png", // Correct path to images in the public folder
      title: "Seamless Billing. Total Control.",
      desc: "Track, manage, and pay bills—hassle-free. Our platform allows you to easily monitor your utility usage and payments. Get real-time updates and notifications to stay on top of your expenses, giving you complete control over your monthly budget.",
    },
    {
      id: 4,
      image: "/banner4.png", // Correct path to images in the public folder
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
        spaceBetween={4}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        slidesPerGroup={1}
        speed={1000}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="w-full h-full"
      >
        {slides.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="w-full relative rounded-2xl overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white text-center px-4 md:space-y-8">
                <h2 className="text-xl md:text-2xl lg:text-5xl font-bold">{item.title}</h2>
                <p className="hidden md:block md:text-2xl text-gray-300 mt-4">{item.desc}</p>

                {user ? (
                  ""
                ) : (
                  <Link
                    to="/auth/register"
                    aria-label="Get Started"
                    className="hidden relative lg:inline-flex items-center justify-center px-10 py-4 overflow-hidden font-mono font-medium tracking-tighter text-white bg-gray-800 rounded-lg group"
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
