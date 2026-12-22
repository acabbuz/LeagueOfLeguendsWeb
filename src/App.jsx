import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Champions from './components/Champions'
import Cards from './components/Cards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

     <Cards/>
    </>
  )
}

export default App
