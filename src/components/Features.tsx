interface Feature {
  title: string;
  description: string;
  ctaText: string;
  imagePlaceholder: string;
}

const features: Feature[] = [
  {
    title: 'Buy, sell, and store hundreds of cryptocurrencies',
    description: 'From Bitcoin to Dogecoin, we make it easy to buy and sell cryptocurrency. Protect your crypto with best-in-class cold storage.',
    ctaText: 'Sign up now',
    imagePlaceholder: 'Trade flow interface',
  },
  {
    title: 'Powerful tools, designed for the advanced trader',
    description: 'Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.',
    ctaText: 'Start trading',
    imagePlaceholder: 'Advanced Trade mobile UI',
  },
  {
    title: 'Zero trading fees, more rewards',
    description: 'Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.',
    ctaText: 'Claim free trial',
    imagePlaceholder: 'Coinbase One trade confirmation',
  },
  {
    title: 'Do more with your crypto with Coinbase Wallet',
    description: 'Store your crypto in your own personal wallet and explore the decentralized web with confidence.',
    ctaText: 'Get started',
    imagePlaceholder: 'Coinbase Wallet home screen',
  },
];

const Features = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  {feature.description}
                </p>
                <a
                  href="#"
                  className="bg-coinbase-blue text-white px-6 py-3 rounded-md text-base font-semibold hover:bg-blue-600 transition-colors inline-block"
                >
                  {feature.ctaText}
                </a>
              </div>
              <div className={`flex justify-center ${index % 2 === 1 ? 'lg:order-1 lg:justify-start' : 'lg:justify-end'}`}>
                <div className="w-full max-w-md bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-8">
                  <div className="bg-white rounded-lg p-6 shadow-lg aspect-video flex items-center justify-center">
                    <p className="text-gray-400 text-sm text-center">{feature.imagePlaceholder}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

