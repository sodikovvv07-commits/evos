import React, { useState } from 'react';
import { filialarData } from '../helpers/const';

export const Fililar = () => {
  const [selectedBranch, setSelectedBranch] = useState(null);

  return (
    <div className="container mx-auto p-4 md:p-10 relative">
      <h1 className="text-4xl font-bold mb-8">Filiallar</h1>

      <div className="flex flex-col gap-4">
        {filialarData.map((branch) => (
          <div 
            key={branch.id} 
            onClick={() => setSelectedBranch(branch)}
            className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center gap-6">
              <img src="https://cp.ectn.uz/files/branches/16.png" alt="logo" className="w-16 h-16 object-contain" />
              <div>
                <h3 className="text-xl font-semibold">{branch.name}</h3>
                <p className="text-gray-400 text-sm mt-1">Ish vaqti: {branch.workTime}</p>
              </div>
            </div>
            <div className="text-gray-400">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
               </svg>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL OVERLAY */}
      {selectedBranch && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="p-6 flex justify-between items-center border-b dark:border-gray-800">
              <h2 className="text-2xl font-bold">{selectedBranch.name}</h2>
              <button 
                onClick={() => setSelectedBranch(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <div className="mb-6">
                <p className="text-gray-500 uppercase text-xs font-bold tracking-widest mb-1">Manzil</p>
                <p className="text-lg">{selectedBranch.address}</p>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-500 uppercase text-xs font-bold tracking-widest mb-1">Ish vaqti</p>
                <p className="text-lg">{selectedBranch.workTime}</p>
              </div>

              <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden relative">
                <img 
                  src={`https://static-maps.yandex.ru/1.x/?ll=${selectedBranch.coords[1]},${selectedBranch.coords[0]}&size=600,300&z=15&l=map&pt=${selectedBranch.coords[1]},${selectedBranch.coords[0]},pm2rdm`} 
                  alt="Map Location"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <div className="bg-white px-4 py-2 rounded-lg shadow-lg text-sm font-bold">
                     {selectedBranch.name}
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};