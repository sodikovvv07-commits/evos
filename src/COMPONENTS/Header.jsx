import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaUser, FaTrash } from "react-icons/fa6";
import { IoBagSharp, IoClose } from "react-icons/io5";
import { useAppContext } from "../Context";
import { useStore } from "./zustand";

const Header = () => {
  // Integrated Zustand Store
  const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen } = useStore();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const totalPrice = cart.reduce((acc, item) => {
    const cleanPrice = Number(String(item.price).replace(/\D/g, ''));
    return acc + (cleanPrice * item.quantity);
  }, 0);

  const { changeLanguage, i18n, t } = useAppContext() || {};

  const nav = [
    { key: "about", link: "/" },
    { key: "branches", link: "/filialar" },
    { key: "vacancies", link: "/vakansiyalar" },
    { key: "tableService", link: "/tableservice" },
  ];

  const toggleDarkMode = () => {
    document.body.classList.toggle('dark');
  };

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "unset";
  }, [isCartOpen]);

  if (!t) return null;

  return (
    <header className="sticky top-0 z-[100]">
      <div className="container px-4 mx-auto h-[60px] md:h-[100px] bg-white dark:bg-black dark:text-white flex justify-between items-center">
        <div className="flex gap-9">
          <Link to="/">
            <img className="w-[100px] md:w-[120px]" src="/logo.png" alt="logo" />
          </Link>

          <div className="lg:flex hidden items-center gap-5">
            {nav.map((c, index) => (
              <Link key={index} to={c.link} className="hover:text-green-500 transition-colors">
                {t(c.key)}
              </Link>
            ))}
            <button className="hidden xl:block bg-blue-400 text-yellow-400 font-bold text-2xl px-4 py-1 rounded-4xl rotate-[-10deg]">
              kids
            </button>
          </div>
        </div>

        <div className="flex items-stretch gap-3 md:gap-5">
          <button
            onClick={toggleDarkMode}
            className="flex rounded-[10px] gap-2 items-center dark:bg-gray-700 bg-gray-100 p-2 px-4 md:p-4 hover:opacity-80 transition"
          >
            <FaMoon />
          </button>

          {/* SAVAT BUTTON */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex relative rounded-[10px] gap-2 items-center p-2 px-4 md:p-4 dark:bg-gray-700 bg-gray-100 hover:opacity-80 transition"
          >
            <IoBagSharp />
            <p className="hidden md:block">Savat</p>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={changeLanguage}
            className="flex gap-2 rounded-[10px] items-center p-2 px-4 md:p-4 dark:bg-gray-700 bg-gray-100 hover:opacity-80 transition"
          >
            {i18n?.language === "uz" ? (
              <><img className="w-[25px] h-[25px] rounded-full object-cover" src="https://cdn-icons-png.freepik.com/256/4855/4855890.png?semt=ais_white_label" alt="uz" /><p className="hidden md:block uppercase font-medium">uzb</p></>
            ) : (
              <><img className="w-[25px] h-[25px] rounded-full object-cover" src="https://static.vecteezy.com/system/resources/thumbnails/011/571/267/small/circle-flag-of-russia-free-png.png" alt="ru" /><p className="hidden md:block uppercase font-medium">ru</p></>
            )}
          </button>

          <button className="hidden md:flex gap-2 rounded-[10px] items-center p-2 px-4 md:p-4 dark:bg-gray-700 bg-gray-100 hover:opacity-80 transition">
            <FaUser />
          </button>
        </div>
      </div>

      {/* SAVAT MODAL (SIDEBAR) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[1000] flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          ></div>

          <div className="relative w-full max-w-md bg-white dark:bg-gray-900 h-full shadow-2xl flex flex-col">
            <div className="p-6 border-b dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-black">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <IoBagSharp className="text-green-500" /> Savat
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition">
                <IoClose size={28} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 items-center border-b pb-4">
                  <img
                    src={item.img}
                    className="w-20 h-20 rounded-xl object-contain bg-gray-50"
                    alt={item.name}
                  />

                  <div className="flex-1">
                    <h4 className="font-bold text-sm line-clamp-1 dark:text-white">{item.name}</h4>
                    <p className="text-green-600 font-bold">{item.price} so'm</p>

                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border rounded-lg bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 hover:text-green-500">-</button>
                        <span className="px-2 font-bold text-sm dark:text-white">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 hover:text-green-500">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-400 ml-auto hover:text-red-600 transition">
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t dark:border-gray-800 bg-gray-50 dark:bg-black">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500 font-medium">Jami:</span>
                  <span className="text-2xl font-black text-green-600">
                    {totalPrice.toLocaleString().replace(/,/g, ' ')} so'm
                  </span>
                </div>
                <button className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg">
                  Buyurtma berish
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;