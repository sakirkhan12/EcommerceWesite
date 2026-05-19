export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">

        <div>

          <h2 className="text-3xl font-bold mb-4">
            ShopZone
          </h2>

          <p className="text-gray-400">
            Modern ecommerce shopping website.
          </p>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Products</li>
            <li>Cart</li>
          </ul>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Categories
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Electronics</li>
            <li>Gaming</li>
            <li>Fashion</li>
          </ul>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Email: support@shopzone.com</li>
            <li>Phone: +91 9876543210</li>
          </ul>

        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-gray-400">
        © 2026 ShopZone. All rights reserved.
      </div>

    </footer>
  );
}