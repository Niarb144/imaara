export default function Hero() {
  return (
    <section className="relative w-full h-screen">

      {/* Background Image */}
      <img
        src="/mall-hero.jpg"
        alt="Mall"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white">
        
        <p className="uppercase text-sm tracking-widest mb-4">
          Event
        </p>

        <h1 className="text-4xl md:text-6xl font-light leading-tight mb-6">
          YOU SHOP. <br /> WE DELIVER.
        </h1>

        <p className="max-w-lg text-sm md:text-base mb-6">
          Enjoy a seamless shopping experience with Imaara Mall delivery services.
        </p>

        <div className="flex gap-4">
          <button className="border px-6 py-3 hover:bg-white hover:text-black transition">
            Learn More
          </button>

          <button className="bg-white text-black px-6 py-3">
            Plan Your Visit
          </button>
        </div>

      </div>

    </section>
  );
}