import React from 'react'
import Navbar from '../components/Navbar'
import Services from '@/app/services/services'
import Footer from '@/app/components/Footer'

function page() {
  return (
    <div>
      <Navbar />
      <Services />
        <Footer />

    </div>
  )
}

export default page
