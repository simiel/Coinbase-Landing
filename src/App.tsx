import Header from './components/Header'
import Hero from './components/Hero'
import UpcomingTokens from './components/UpcomingTokens'
import CreditCard from './components/CreditCard'
import CryptoShowcase from './components/CryptoShowcase'
import Features from './components/Features'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <UpcomingTokens />
        <CreditCard />
        <CryptoShowcase />
        <Features />
      </main>
      <Footer />
    </div>
  )
}

export default App
