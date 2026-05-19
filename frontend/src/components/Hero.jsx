export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

      <div>
        <h1 className="text-5xl font-bold leading-tight mb-6">
          Discover Modern Shopping Experience
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Explore premium gadgets, fashion accessories
          and trending products with amazing deals.
        </p>

        <div className="flex gap-4">

          <button className="bg-black text-white px-6 py-3 rounded-2xl">
            Shop Now
          </button>

          <button className="border border-black px-6 py-3 rounded-2xl">
            Explore
          </button>

        </div>
      </div>

      <img
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
        alt="hero"
        className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
      />

    </section>
  );
}