import React from 'react'
import MainLayout from './layout/MainLayout'
import { HeroFullSlider } from './components/Hero/HeroFullSlider'
import { HeroStatic } from './components/Hero/HeroStatic'
import { HeroSplitSlider } from './components/Hero/HeroSplitSlider'
import { CardsSlider } from './components/CardsSlider'
import { Newsletter } from './components/Newsletter'
import { LeftImageFeature } from './components/TextImage/LeftImageFeature'
import { RightImageFeature } from './components/TextImage/RightImageFeature'
import { FeaturesGrid } from './components/GridComponent'
import { TestimonialSlider } from './components/TestimonialSlider'
import { Accordion } from './components/Accordion'

function App() {
  return (
    <>
    <MainLayout>
      <HeroStatic/>
      <HeroFullSlider/>
      <HeroSplitSlider/>
      <CardsSlider/>
      <Accordion/>
      <LeftImageFeature/>
      <TestimonialSlider/>
      <RightImageFeature/>
      <Newsletter/>
      <FeaturesGrid/>
    </MainLayout>
    </>
  )
}

export default App
