import React, { useState } from "react";

const prod = [
  {
    id: 1,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/082a00de48c69ade78441d7515a09cd4.PNG",
    title: "title1",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "26 000 so'm",
  },
  {
    id: 2,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/082a00de48c69ade78441d7515a09cd4.PNG",
    title: "title2",
    desc: "Tovuq go'shti-gril, yangi, qizil piyoz halqasi, cho'zinchoq bo'rsildoq bulochkadagi tutunli barbekyu sousi bilan",
    price: "23 000 so'm",
  },
  {
    id: 3,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/2d2e26aa7ff0d55591bd7acd08bedade.PNG",
    title: "title3",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "34 000 so'm",
  },
  {
    id: 4,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/88b94f96f270241940e7c7648ff4c8c9.PNG",
    title: "title4",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "60 000 so'm",
  },
  {
    id: 6,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/e2770e5ff40fed4d5fd3ae57ff019777.PNG",
    title: "title5",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "34 000 so'm",
  },
  {
    id: 7,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/8052a8cb394a7f0a564d6193c20de26e.PNG",
    title: "title1",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "26 000 so'm",
  },
  {
    id: 8,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/082a00de48c69ade78441d7515a09cd4.PNG",
    title: "title2",
    desc: "Tovuq go'shti-gril, yangi, qizil piyoz halqasi, cho'zinchoq bo'rsildoq bulochkadagi tutunli barbekyu sousi bilan",
    price: "23 000 so'm",
  },
  {
    id: 9,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/88b94f96f270241940e7c7648ff4c8c9.PNG",
    title: "title4",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "60 000 so'm",
  },
  {
    id: 10,
    img: "https://16a9564f-f8ec-42ba-a998-3027aa809e50.selstorage.ru/evos/72611/30864/images/items/e2770e5ff40fed4d5fd3ae57ff019777.PNG",
    title: "title5",
    desc: "Shirali gril mol go'shti, yangi, qizil piyoz halqasi, cho'zinchoq, bo'rsildoq bulochkadagi tutunli \"barbekyu\" sousi bilan",
    price: "34 000 so'm",
  },
];

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { Navigation, Pagination } from "swiper/modules";
import { GrNext, GrPrevious } from "react-icons/gr";
import { aksiyalar } from "../helpers/const";
import { useAppContext } from "../Context";

const Hits = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { changeLanguage, i18n, t } = useAppContext();

  return (
    <div className="bg-[#F2F4F7] dark:bg-black py-12 px-4 font-sans">
      <h1 className="text-3xl text-center font-bold mb-10 dark:text-white text-gray-900">
        {t("hit")}
      </h1>

      <div className="relative">
        <Swiper
          slidesPerView={5}
          spaceBetween={10}
          centeredSlides={true}
          centerInsufficientSlides={true}
          loop={true}
          initialSlide={2} 
          modules={[Pagination, Navigation]}
          navigation={{
            nextEl: ".hero-next",
            prevEl: ".hero-prev",
          }}
          className="mySwiper1"
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
        >
          {prod.map((p) => (
            <SwiperSlide key={p.id}>
              <div
                onClick={() => setSelectedProduct(p)}
                className="slide-inner bg-white rounded-2xl p-5 transition-all duration-300 dark:bg-gray-700  bg-white rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all hover: border border-transparent hover:border-gray-100"
              >
                <div className="aspect-square flex items-center justify-center mb-4">
                  <img
                    className="w-full ob ject-contain group-hover:scale-105 transition-transform"
                    src={p.img}
                    alt={p.title}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t(p.title)}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                    {p.desc}
                  </p>
                  <p className="text-green-700 font-bold mb-4">{p.price}</p>
                  <button className="w-full py-2.5 bg-[#F8F9FB] dark:bg-black dark:text-white rounded-xl hover:text-black font-medium hover:bg-gray-200 transition-colors">
                    {t("button")}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-prev bg-white p-3 rounded-full cursor-pointer absolute -bottom-15 left-1/2 -translate-x-9 z-10">
          <GrPrevious />
        </div>
        <div className="hero-next p-3 bg-white rounded-full cursor-pointer absolute -bottom-15 left-1/2 translate-x-9 z-10">
          <GrNext />
        </div>
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-gray-100/80 backdrop-blur-sm">
          {/* Main White Card */}
          <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-16 relative">
            {/* Left: Image */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.title}
                className="w-full max-w-[400px] object-contain"
              />
            </div>

            <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {selectedProduct.title}
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-md">
                {selectedProduct.desc}
              </p>

              <button className="w-full md:w-auto flex items-center justify-between gap-12 bg-[#007D54] hover:bg-[#006342] text-white px-8 py-4 rounded-xl transition-all active:scale-95 shadow-lg">
                <span className="font-semibold text-lg">Savatga qo'shish</span>
                <span className="font-bold text-lg border-l border-white/20 pl-6">
                  {selectedProduct.price}
                </span>
              </button>
            </div>
          </div>

          <button
            onClick={() => setSelectedProduct(null)}
            className="mt-8 bg-[#007D54] hover:bg-[#006342] text-white px-10 py-3 rounded-xl font-semibold transition-all shadow-md"
          >
            Ortga
          </button>
        </div>
      )}
    </div>
  );
};

export default Hits;
