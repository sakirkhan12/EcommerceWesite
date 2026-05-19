export default function OrderSuccess() {

  return (

    <div className="h-[80vh] flex flex-col items-center justify-center">

      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center">

        <h1 className="text-5xl font-bold text-green-600 mb-4">
          Order Placed Successfully 🎉
        </h1>

        <p className="text-gray-500 text-lg">
          Your order will be delivered soon.
        </p>

      </div>

    </div>
  );
}