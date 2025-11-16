const UpcomingTokens = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Get early access to upcoming tokens, starting with Monad
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Be among the first to buy upcoming tokens of your favorite projects, exclusively on Coinbase. The first sale with Monad (MON) runs from November 17-22. Get ready by funding your account with USDC now.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="bg-coinbase-blue text-white px-6 py-3 rounded-md text-base font-semibold hover:bg-blue-600 transition-colors inline-block text-center"
                >
                  Set a reminder
                </a>
                <a
                  href="#"
                  className="bg-white text-coinbase-blue px-6 py-3 rounded-md text-base font-semibold hover:bg-gray-50 transition-colors inline-block text-center border border-coinbase-blue"
                >
                  Learn more
                </a>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">MON</span>
                  </div>
                  <p className="text-gray-400 text-sm">Monad token illustration placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingTokens;

