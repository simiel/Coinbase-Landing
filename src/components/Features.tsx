interface Feature {
  title: string;
  description: string;
  icon: string;
  linkText: string;
}

const features: Feature[] = [
  {
    title: 'Coinbase Wallet',
    description: 'A self-custody wallet that gives you complete control of your crypto. Buy, store, send and swap crypto.',
    icon: '💼',
    linkText: 'Learn more',
  },
  {
    title: 'Coinbase One',
    description: 'Zero trading fees, priority support, and exclusive features. Get started with a 30-day free trial.',
    icon: '⭐',
    linkText: 'Learn more',
  },
  {
    title: 'Coinbase Prime',
    description: 'Professional-grade trading platform for institutions and high-volume traders.',
    icon: '🏢',
    linkText: 'Learn more',
  },
];

const Features = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The most trusted cryptocurrency platform
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are a few reasons why you should choose Coinbase
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-6">{feature.description}</p>
              <a
                href="#"
                className="text-coinbase-blue hover:text-blue-600 font-semibold inline-flex items-center"
              >
                {feature.linkText}
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

