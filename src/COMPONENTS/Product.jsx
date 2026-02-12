import React from 'react';
import { useStore } from './zustand'; 

const Product = ({ title, pro, path }) => {
    const addToCart = useStore((state) => state.addToCart);

    return (
        <section className="pt-[70px]" id={path}>
            <h1 className="text-5xl py-4 font-bold dark:text-white">{title}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[30px]">
                {pro.map((a) => (
                    <div key={a.id} className="p-5 bg-white dark:bg-gray-800 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
                        <div>
                            <div className="overflow-hidden rounded-xl">
                                <img 
                                    src={a.img} 
                                    className="px-5 w-full h-48 object-contain hover:scale-105 transition-transform duration-300" 
                                    alt={a.name} 
                                />
                            </div>
                            <h1 className="text-2xl font-semibold pt-4 dark:text-white">{a.name}</h1>
                            <p className="py-3 text-gray-400 text-sm line-clamp-2">{a.desc}</p>
                        </div>

                        <div>
                            <p className="text-green-600 dark:text-green-400 font-bold text-2xl py-4">
                                {a.price.toLocaleString()} so'm
                            </p>
                            <button 
                                onClick={() => addToCart(a)}
                                className="w-full bg-[#F2F4F7] dark:bg-black dark:text-white p-4 text-xl rounded-2xl font-bold hover:bg-green-500 hover:text-white transition-all active:scale-95"
                            >
                                Savatga Qo'shish
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Product;