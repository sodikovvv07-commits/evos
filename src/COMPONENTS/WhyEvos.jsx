import { FaShieldAlt, FaMapMarkerAlt, FaUsers, FaChartLine, FaClipboardList, FaStopwatch } from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaShieldAlt className="text-green-600 w-8 h-8" />,
    title: "Oziq-ovqat sifatini nazorat qilish",
    desc: `Mehmonlar uchun oziq-ovqat xavfsizligi va lazzatlanishi bizning asosiy e'tiborimizdir.
    Biz HACCPni - ishlab chiqarishni tashkil etish qoidalari to'plamini joriy qildik,
    bu iste'molchi uchun yuqori sifatli va xavfsiz mahsulot bilan ta'minlashni kafolatlaydi.
    Oshxona va zallardagi jarayonlar avtomatlashtirilgan.`,
  },
  {
    id: 2,
    icon: <FaMapMarkerAlt className="text-green-600 w-8 h-8" />,
    title: "Har doim yoningizda",
    desc: `O’zbekiston Respublikasi bo’ylab 75 ta filial. Qaysi EVOS restorani
    uyingiz yoki ofisingizga yaqin? Bu yerda har bir filialning
    <span className="text-red-500">joylashuvi</span>`,
  },
  {
    id: 3,
    icon: <FaUsers className="text-green-600 w-8 h-8" />,
    title: "Sharqona mehmondo'stlik",
    desc: `Bizning mazzali taomlarimiz siri nimada? Hammasi juda oddiy.
    Biz sizga o’z yaqinlarimizga tayyorlagan kabi g’amxo’rlik va iliqlik bilan tayyorlanamiz!`,
  },
  {
    id: 4,
    icon: <FaChartLine className="text-green-600 w-8 h-8" />,
    title: "Tez, mazali, tabiiy",
    desc: `Faqat tabiiy mahsulotlardan tayyorlangan sevimli taomlaringizni tez yetkazib berish`,
  },
  {
    id: 5,
    icon: <FaClipboardList className="text-green-600 w-8 h-8" />,
    title: "Turli xil menyu",
    desc: `Ishonchimiz komil-ki, restoranning har bir tashrifchisi menyudan
    har qanday lazzat uchun o'zining sevimli taomlarini topadi va bizdan och qaytmaydi!`,
  },
  {
    id: 6,
    icon: <FaStopwatch className="text-green-600 w-8 h-8" />,
    title: "Tez yetkazib berish xizmati",
    desc: `Toshkent shahrida o'rtacha yetkazib berish muddati odatda 15-20 daqiqadan oshmaydi!`,
  },
];

const WhyEvos = () => {
  return (
    <section className="dark:text-white max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-center font-bold text-2xl mb-12">Nega Evos?</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border border-gray-200 rounded-lg overflow-hidden">
        {features.map(({ id, icon, title, desc }) => (
          <div
            key={id}
            className="p-8 border-b border-r dark:bg-gray-700 last:border-r-0 last:border-b-0 bg-gray-50 hover:bg-white hover:text-black transition-colors cursor-pointer"
            style={{
              borderColor: "#e5e7eb", 
            }}
          >
            <div className="inline-flex items-center justify-center mb-5 rounded-md bg-green-100 w-12 h-12">
              {icon}
            </div>
            <h3 className="font-semibold mb-3">{title}</h3>
            <p className="text-gray-500 leading-relaxed" dangerouslySetInnerHTML={{ __html: desc.replace(/\n/g, "<br />") }} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyEvos;
