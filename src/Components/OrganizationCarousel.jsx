import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import descoImg from "../assets/images/desco.png";
import nescoImg from "../assets/images/nesco.png";
import wasaImg from "../assets/images/wasa.png";
import btclImg from "../assets/images/btcl.svg";
import carnivalImg from "../assets/images/carnival.svg";
import creditImg from "../assets/images/credit.png";
import tistaImg from "../assets/images/tista.jpg";
import pdbImg from "../assets/images/pdb.png";
import wpdaImg from "../assets/images/wapda.png";
const OrganizationCarousel = () => {
  const organizations = [
    { name: "DESCO", logo: descoImg },
    { name: "NESCO", logo: nescoImg },
    { name: "WASA", logo: wasaImg },
    { name: "BTCL", logo: btclImg },
    { name: "CARNIVAL", logo: carnivalImg },
    { name: "VISA", logo: creditImg },
    { name: "TISTA", logo: tistaImg },
    { name: "PDB", logo: pdbImg },
    { name: "WPDA", logo: wpdaImg },
  ];
  return (
    <div className="my-24 w-11/12 mx-auto">
      <div className="relative px-4 sm:px-0">
        <h3 className="text-3xl font-semibold text-black text-center mb-6">
          Trusted by Leading Organizations
        </h3>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={4}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {organizations.map((org, index) => (
            <SwiperSlide key={index}>
              <div className="flex justify-center items-center">
                <img
                  src={org.logo}
                  alt={`${org.name} logo`}
                  className="h-16 w-auto sm:h-20 object-contain"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default OrganizationCarousel;
