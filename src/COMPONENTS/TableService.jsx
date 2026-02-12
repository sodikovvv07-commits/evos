import React from 'react';

export function TableService() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-8 text-center md:text-left">Table Service</h1>
      
      <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl bg-black" style={{ paddingTop: '56.25%' }}>
        <iframe 
          className="absolute top-0 left-0 b-0 r-0 w-full h-full"
          src="https://www.youtube.com/embed/y2sTRfI_WaY?si=FyGEloXaI06dDOwp&amp;start=41" 
          title="EVOS Table Service" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin" 
          allowFullScreen
        ></iframe>
      </div>

      <div className="mt-8 text-lg text-gray-700 dark:text-gray-300">
        <p>EVOS dan ajoyib yangilik! Endi stolga xizmat ko'rsatish yanada qulay.</p>
      </div>
    </div>
  );
}