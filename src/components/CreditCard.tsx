const CreditCard = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 md:p-12 lg:p-16 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Turn everything you buy into Bitcoin.
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Earn up to 4% Bitcoin back on every purchase. Exclusively available to Coinbase One members.
              </p>
              <a
                href="#"
                className="bg-coinbase-blue text-white px-6 py-3 rounded-md text-base font-semibold hover:bg-blue-600 transition-colors inline-block"
              >
                Apply now
              </a>
            </div>
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="w-full max-w-md bg-gradient-to-br from-orange-400 to-red-500 rounded-xl p-8 shadow-xl">
                <div className="bg-white rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-12 h-8 bg-gray-800 rounded"></div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Coinbase</p>
                      <p className="text-sm font-semibold text-gray-900">Credit Card</p>
                    </div>
                  </div>
                  <div className="mt-8">
                    <p className="text-gray-400 text-sm mb-2">Card illustration placeholder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreditCard;

