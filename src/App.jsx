import React from 'react'
import ProductsList from './components/ProductsList'
import Header from './components/HeaderAndFooter/Header'
import HeroSection from './components/HeroSection'

const App = () => {
  return (
    <>
      <Header/>
      <HeroSection/>
      <ProductsList/>
    </>
  )
}

export default App