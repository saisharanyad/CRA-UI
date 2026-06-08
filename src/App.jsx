import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Outlet } from 'react-router-dom'

function App() {
  
  return (
    <div className="app-container">
     <Header/>
     <main className="main-content">
     <Outlet/>
     </main>
     <Footer/>
    </div>
  )
}

export default App
