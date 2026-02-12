import React, { useState } from 'react';
import { vacanciesData } from '../helpers/const';

export function Vakansiyalar() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const benefits = [
    { title: "Ahil jamoa", desc: "Bizda hamisha quvnoq va do'stona muhit" },
    { title: "Moslashuvchan grafik", desc: "O'qish va ishni birga olib boring" },
    { title: "Karyera", desc: "Kassirlikdan menejerlikkacha o'sish imkoni" },
  ];

  const faqs = [
    { q: "Ishga kirish uchun nima qilish kerak?", a: "Anketani to'ldiring va biz sizga 24 soat ichida qo'ng'iroq qilamiz." },
    { q: "Ish tajribasi shartmi?", a: "Yo'q, biz o'zimiz hammasini noldan o'rgatamiz!" },
  ];

  return (
    <div className="container mx-auto p-4 md:p-10">
      <h1 className="text-4xl font-bold mb-8">Bo'sh ish o'rinlari</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {benefits.map((item, i) => (
          <div key={i} className="p-6 bg-green-50 dark:bg-gray-800 rounded-2xl border-l-4 border-green-500">
            <h4 className="font-bold text-lg mb-1">{item.title}</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {vacanciesData.map((job) => (
          <div 
            key={job.id} 
            onClick={() => setSelectedJob(job)}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-lg cursor-pointer transition-all"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-green-600 mb-2">{job.title}</h3>
                <p className="text-gray-500">{job.location}</p>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Aktiv</span>
            </div>
            <p className="mt-4 font-semibold text-lg">{job.salary}</p>
            <button className="mt-6 w-full py-3 bg-gray-100 dark:bg-gray-700 rounded-xl font-bold hover:bg-green-500 hover:text-white transition">
              Batafsil
            </button>
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Ko'p so'raladigan savollar</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b dark:border-gray-700">
              <button 
                onClick={() => setActiveAccordion(activeAccordion === i ? null : i)}
                className="w-full flex justify-between items-center py-4 text-left font-semibold text-lg"
              >
                <span>{faq.q}</span>
                <span className="text-green-500">{activeAccordion === i ? '−' : '+'}</span>
              </button>
              {activeAccordion === i && (
                <div className="pb-4 text-gray-600 dark:text-gray-400 animate-in slide-in-from-top-2 duration-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b dark:border-gray-800 flex justify-between items-center bg-green-500 text-white">
              <h2 className="text-2xl font-bold">{selectedJob.title}</h2>
              <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-white/20 rounded-full">✕</button>
            </div>
            <div className="p-8">
              <p className="text-gray-400 text-sm font-bold mb-2">VAZIFALAR:</p>
              <p className="text-lg mb-6">{selectedJob.description}</p>
              <div className="p-4 bg-green-50 dark:bg-gray-800 rounded-2xl mb-8">
                <p className="text-green-600 dark:text-green-400 font-bold text-center text-xl">{selectedJob.salary}</p>
              </div>
              <button className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 transition">Ariza topshirish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}