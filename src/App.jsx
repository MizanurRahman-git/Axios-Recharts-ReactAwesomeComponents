import { Suspense } from 'react'
import './App.css'
import DaisyNav from './Components/DaisyUi/DaisyNav'
import Navber from './Components/NavBer/Navber'
import PricingOption from './Components/PricingOption/PricingOption'
import Recharts from './Components/ResultChart/Recharts'

const pricingPromise = fetch('PricingData.json').then(res => res.json())

function App() {
 

  return (
    <>
      <header>
        <Navber/>
      </header>
      <main>
        <Suspense fallback={<h1>Loading....</h1>}>
            <PricingOption pricingPromise={pricingPromise} />
        </Suspense>

        <Recharts/>
      </main>
      
    </>
  )
}

export default App
