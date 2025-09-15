import './App.css'
import Header from './Componets/Coman/Header'
import NeolithIconicHero from './layout/HeroSection'
import AppRouter from './Routes/AppRouter'


function App() {

  return (
    <>
      <AppRouter />



      {/* <Header />
      <NeolithIconicHero />


      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">NEOLITH Header Demo</h1>
          <div className="space-y-8">
            {Array.from({ length: 20 }, (_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Section {i + 1}</h2>
                <p className="text-gray-600 leading-relaxed">
                  This is demo content to showcase the header behavior. The header will hide when scrolling down and
                  reappear when scrolling up, just like the original design. The navigation is fully responsive with a
                  mobile menu for smaller screens.
                </p>
              </div>
            ))}
          </div>
        </div>
      </main> */}

    </>
  )
}

export default App
