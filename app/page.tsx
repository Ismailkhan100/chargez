import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/Home'
import Footer from './components/Footer'

export default function Page() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <Footer />
    </div>
  )
}