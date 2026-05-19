export default function Categories() {

  const categories = [
    "Electronics",
    "Fashion",
    "Gaming",
    "Accessories",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold">
          Top Categories
        </h2>

        <button className="font-semibold">
          View All
        </button>

      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {categories.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-8 text-center shadow hover:shadow-2xl transition"
          >
            <h3 className="text-2xl font-semibold">
              {item}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}