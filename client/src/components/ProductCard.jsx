function ProductCard({ product, onBuy }) {
  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl overflow-hidden transform hover:-translate-y-1 transition duration-300">
      {/* Product Image */}
      <div className="w-full h-56 bg-gray-100 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-grow p-5">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2">
          {product.title}
        </h3>

        {/* Price */}
        <p className="text-2xl font-extrabold text-indigo-600 mb-4">
          ${product.price}
        </p>

        {/* Spacer to push button down */}
        <div className="flex-grow" />

        {/* Buy Button */}
        <button
          onClick={onBuy}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium px-4 py-2 rounded-lg shadow hover:from-indigo-600 hover:to-purple-700 transition"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
