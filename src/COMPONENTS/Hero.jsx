import { FaHamburger } from "react-icons/fa";
import { FaBacon, FaHotdog } from "react-icons/fa6";
import { GiHamburger, GiSaltShaker } from "react-icons/gi";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";
import { useTranslation } from "react-i18next";



const Hero = () => {

  const {i18n,t} = useTranslation()


  return (
    <div className="bg-[#32724e] no-select">
      <img src="line.png" alt="line" className="w-full" />
      <div className="container mx-auto px-5">
        <Swiper
          loop={true}
          navigation={true}
          modules={[Pagination, Navigation]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 container mx-auto items-center py-[50px]">
              <div className="text-white">
                <h1 className="text-[25px] md:text-[45px] font-bold leading-[42px] py-4">
                  {t("heroh1")}
                </h1>
                <div className="flex gap-4 md:gap-6 py-4 text-xl">
                  <GiSaltShaker className="md:text-3xl" />
                  <FaHamburger className="md:text-3xl" />
                  <FaHotdog className="md:text-3xl" />
                  <GiHamburger className="md:text-3xl" />
                  <FaBacon className="md:text-3xl" />
                </div>
                <p className="text-[15px] md:text-[18px] py-4">
                  {t("herop")}
                </p>
                <a className="text-xl underline py-5" href="#">
                  {t("heroa")}
                </a>
                <div className="flex gap-5 pt-4">
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border-amber-200 bg-[#259b07] text-[16px] rounded">
                    {t("hero1")}
                  </button>
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border-amber-200 bg-[#259b07] text-[16px] rounded">
                    {t("hero2")} {"->"}
                  </button>
                </div>
                <div className="flex gap-5 py-4">
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border-amber-200 bg-[#259b07] text-[16px] rounded">
                    {t("hero3")}
                  </button>
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border border-1 hover:bg-[#259b07] border-white text-[16px] rounded hover:border-amber-200">
                    {t("hero4")}
                  </button>
                </div>
              </div>

              <img
                className="rounded-3xl"
                src="/hero-1.png"
                alt="img"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 container mx-auto items-center py-9">
              <div className="text-white">
                <h1 className="text-[25px] md:text-[45px] font-bold leading-[42px] py-4">
                  {t("heroh1")}
                </h1>
                <div className="flex gap-4 md:gap-6 text-xl py-4">
                  <GiSaltShaker className="md:text-3xl" />
                  <FaHamburger className="md:text-3xl" />
                  <FaHotdog className="md:text-3xl" />
                  <GiHamburger className="md:text-3xl" />
                  <FaBacon className="md:text-3xl" />
                </div>
                <p className="text-[15px] md:text-[18px] py-4">
                  {t("herop")}
                </p>
                <a className="text-xl underline py-5" href="#">
                 {t("heroa")}
                </a>
                <div className="flex gap-5 pt-4">
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border-amber-200 bg-[#259b07] text-[16px] rounded">
                    {t("hero1")} 
                  </button>
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border-amber-200 bg-[#259b07] text-[16px] rounded">
                  {t("hero2")} {"->"}               
                 </button>
                </div>
                <div className="flex gap-5 py-4">
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border-amber-200 bg-[#259b07] text-[16px] rounded">
                    {t("hero3")}
                  </button>
                  <button className="w-[170px] transition-all hover:shadow hover:shadow-amber-100 h-[50px] border border border-1 hover:bg-[#259b07] border-white text-[16px] rounded hover:border-amber-200">
                    {t("hero4")}
                  </button>
                </div>
              </div>

              <img
                className="rounded-3xl"
                src="/hero-2.png"
                alt="img"
              />
            </div>
          </SwiperSlide>
        </Swiper>

        {/* <div className="flex sticky mt-5 z-2 bottom-0 py-5 px-5 rounded-2xl gap-[50px] overflow-auto no-scrollbar bg-white overflow-hidden overflow-x-scroll">
            {
                filters.map((c)=> (
                    <a className="white-nowrap text-[20px]" href={c.path}>{c.name}</a>
                ))
            }
        </div> */}
      </div>
    </div>
  );
};

export default Hero;
