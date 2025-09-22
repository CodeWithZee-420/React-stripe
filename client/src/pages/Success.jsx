function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 via-teal-500 to-blue-600">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-10 max-w-md text-center">
        <div className="text-green-600 text-7xl mb-4">✅</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-3">
          Payment Successful!
        </h1>
        <p className="text-gray-700 mb-6">
          Thank you for your purchase. Your order has been processed
          successfully.
        </p>
        <a
          href="/"
          className="inline-block bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}

export default Success;
