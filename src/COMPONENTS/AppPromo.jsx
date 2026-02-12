import { FiShield, FiCreditCard, FiTrendingUp, FiSmile } from "react-icons/fi";

const AppPromo = () => {
  return (
    <section className="bg-white dark:bg-black dark:text-white py-20">
      <div className="container mx-auto px-7 md:px-0 grid grid-cols-1 lg:grid-cols-3 gap-12">

    
        <div className="flex justify-start md:justify-center">
          <img
            src="/evos-app.png"
            alt="EVOS App"
            className="max-w-[280px]"
          />
        </div>

       
        <div>
          <h2 className="text-5xl font-bold text-green-600 mb-4">
            Sevimli taomlar
          </h2>
          <h3 className="text-2xl font-bold mb-3">
            bir marta bosish bilan
          </h3>
          <p className="text-gray-400 mb-10">
            Telefoningizdagi kamerani yoqing va QR kodni skanerlang
          </p>

          <ul className="space-y-6">
            <li className="flex items-center gap-4">
            
              <span>Qulay filialning manzilini toping</span>
            </li>

            <li className="flex items-center gap-4">
              <span>Sevimli taomlaringizni buyurtma qiling</span>
            </li>

            <li className="flex items-center gap-4">
              <span>Aktsiyalarni va maxsus takliflarni kuzatib boring</span>
            </li>

            <li className="flex items-center gap-4">
              <span>Buyurtmani oling va zavqlaning! Yoqimli ishtaha!</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start md:items-center gap-6">
          <img src="/app-store.png" alt="App Store" className="w-44" />
          <img src="https://evos.uz/images/evos_qr-code_iphone.svg" alt="QR iOS" className="w-32" />

          <img src="/google.png" alt="Google Play" className="w-44 mt-6" />
          <img src="https://evos.uz/images/evos_qr-code_android.svg" alt="QR Android" className="w-32" />
        </div>

      </div>
    </section>
  );
};

export default AppPromo;
