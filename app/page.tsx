"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <h1 className="text-6xl md:text-7xl font-black mb-8 text-black leading-tight">
              Запознај го Бојал!
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-12 leading-relaxed font-medium">
              Железарија со{" "}
              <mark className="inline-block text-bold bg-red-500 px-1">
                традиција
              </mark>{" "}
              во Македонска Каменица, која веќе 19 години нуди{" "}
              <mark className="inline-block text-bold bg-yellow px-1 my-2">
                квалитетни
              </mark>{" "}
              алати, бои и материјали за
              <mark className="inline-block text-bold bg-purple-500 px-1 my-2 ml-1">
                домот
              </mark>{" "}
              и градежништвото. Нашата приказна е{" "}
              <mark className="inline-block text-bold bg-orange-500 px-1 my-2 ml-1">
                заедничка
              </mark>{" "}
              со онаа на мајсторите и семејствата што ни веруваат веќе{" "}
              <mark className="inline-block text-bold bg-blue-500 px-1 my-2 ml-1">
                19 години
              </mark>
            </p>
            <a
              href="/pricelist"
              className="inline-flex items-center justify-center bg-black text-white px-10 py-4 font-bold text-lg rounded-lg hover:bg-gray-800 transition-all hover:shadow-lg"
            >
              Нашата понуда
            </a>
          </div>

          {/* Right column (image) */}
          <div className="flex justify-center md:justify-end">
            <Image
              src="/bojal-graphic.png"
              alt="Бојал Илустрација"
              width={600}
              height={600}
              className="w-full max-w-md md:max-w-lg lg:max-w-xl h-auto"
              style={{ borderRadius: "60px" }}
            />
          </div>
        </div>

        {/* Map Section */}
        <div className="max-w-7xl mx-auto px-6 mb-20 mt-40">
          <h2 className="text-3xl md:text-4xl font-black mb-8 text-black">
            Каде се наоѓаме?
          </h2>
          <div className="w-full h-100 rounded-sm overflow-hidden border-2 border-black shadow-lg">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.5234567890123!2d21.9!3d41.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1354d5c5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sIndustriska%2033%2C%202304%20Makedonska%20Kamenica!5e0!3m2!1smk!2smk!4v1234567890"
            />
          </div>
          <p className="text-lg font-semibold text-black mt-6">
            📍 Индустриска 33, 2304 Македонска Каменица
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-black text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black mb-16 text-white text-pretty">
            Зошто да нe изберете?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 border-l-4 border-purple">
              <h3 className="text-2xl font-bold mb-4">Висока Квалитет</h3>
              <p className="text-gray-300 leading-relaxed">
                Ние нудиме само производи од најдобрите производители со
                гарантиран квалитет.
              </p>
            </div>
            <div className="p-8 border-l-4 border-red">
              <h3 className="text-2xl font-bold mb-4">Конкурентни Цени</h3>
              <p className="text-gray-300 leading-relaxed">
                Најдобрите цени на пазарот со редовни попусти и специјални
                понуди за верни клиенти.
              </p>
            </div>
            <div className="p-8 border-l-4 border-yellow-400">
              <h3 className="text-2xl font-bold mb-4">Стручна Помош</h3>
              <p className="text-gray-300 leading-relaxed">
                Нашиот тим е секогаш подготвен да ви помогне и да даде совет за
                вашите потреби.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
