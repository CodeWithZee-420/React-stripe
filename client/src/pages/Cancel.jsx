function Cancel() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-400 via-pink-500 to-red-600">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-10 max-w-md text-center">
        <div className="text-red-600 text-7xl mb-4">❌</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-3">
          Payment Canceled
        </h1>
        <p className="text-gray-700 mb-6">
          Oops! Your payment didn’t go through. Please try again when you’re
          ready.
        </p>
        <a
          href="/"
          className="inline-block bg-red-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-red-700 transition"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}

export default Cancel;
