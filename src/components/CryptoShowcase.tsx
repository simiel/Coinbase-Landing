interface Crypto {
  name: string;
  symbol: string;
  price: string;
  change: string;
  changePositive: boolean;
}

const cryptocurrencies: Crypto[] = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$43,245.67', change: '+2.34%', changePositive: true },
  { name: 'Ethereum', symbol: 'ETH', price: '$2,456.78', change: '+1.89%', changePositive: true },
  { name: 'Tether', symbol: 'USDT', price: '$1.00', change: '+0.01%', changePositive: true },
  { name: 'XRP', symbol: 'XRP', price: '$0.62', change: '+3.45%', changePositive: true },
  { name: 'BNB', symbol: 'BNB', price: '$315.23', change: '+1.23%', changePositive: true },
  { name: 'Solana', symbol: 'SOL', price: '$98.45', change: '-0.45%', changePositive: false },
];

const CryptoShowcase = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore crypto like Bitcoin, Ethereum, and Dogecoin
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cryptocurrencies.map((crypto) => (
            <div
              key={crypto.symbol}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">{crypto.symbol[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{crypto.name}</h3>
                    <p className="text-sm text-gray-500">{crypto.symbol}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold text-gray-900">{crypto.price}</span>
                <span
                  className={`text-sm font-medium ${
                    crypto.changePositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {crypto.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center text-coinbase-blue hover:text-blue-600 font-semibold"
          >
            See more assets
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CryptoShowcase;

