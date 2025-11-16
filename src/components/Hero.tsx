const Hero = () => {
  return (
    <section className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            The future of money is here
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Sign up and get up to $2,000 in crypto¹
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#"
              className="bg-coinbase-blue text-white px-8 py-4 rounded-md text-base font-semibold hover:bg-blue-600 transition-colors inline-block"
            >
              Sign up and get started
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-gray-900 px-8 py-4 text-base font-semibold underline"
            >
              Learn more
            </a>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            ¹Terms apply. Crypto rewards not available in Hawaii or for Coinbase One members. Restrictions apply.
          </p>
        </div>
        
        {/* Hero Image/Illustration Placeholder */}
        <div className="mt-12 md:mt-16 lg:mt-20">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 md:p-12 lg:p-16 max-w-5xl mx-auto">
            <div className="aspect-video bg-white rounded-lg shadow-lg flex items-center justify-center">
              <p className="text-gray-400 text-sm">Hero illustration placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

