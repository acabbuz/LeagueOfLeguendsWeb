import { useState } from 'react'

import './App.css'

import Cards from './components/Cards'
import Header from './components/Header';
import { ThemeProvider } from './context/ThemeProvider'
import { CampeonesProvider } from './context/CampeonesProvider';

function App() {
  return (
    <>
    <ThemeProvider>
      <CampeonesProvider>

        <Header/>

            <main>
              <Cards/>
            </main>
    
      </CampeonesProvider>
    
   
    </ThemeProvider>
    
    </>
  )
}

export default App
