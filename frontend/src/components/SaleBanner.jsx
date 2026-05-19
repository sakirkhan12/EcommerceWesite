export default function SaleBanner() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="bg-black text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">

        <div>

          <h2 className="text-4xl font-bold mb-4">
            Big Sale Up To 50% Off 
          </h2>

          <p className="text-gray-300 text-lg">
            Limited time offer on premium products.
          </p>

        </div>

        <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold">
          Shop Deals
        </button>

      </div>

    </section>
  );
}