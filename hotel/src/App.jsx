import { useState } from 'react'
import './App.css'
import HeroSection from './layout/HeroSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="text-3xl font-bold underline  text-amber-300" >
        Hello world!
      </div>

      <HeroSection />
    </>
  )
}

export default App
