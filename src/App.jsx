import React from 'react'
import SmoothScroll from './SmoothScroll';
import Header from './components/Header';
import Hero from './sections/Hero';
import Taste from './sections/Taste';
import Quality from './sections/Quality';
import Parallax from './sections/Parallax';
import Footer from './components/Footer';

const App = () => {
  return (
    <div>
      <SmoothScroll>
        <Header />
        <Hero />
        <Taste />
        <Quality />
        <Parallax />
        <Footer />
      </SmoothScroll>
    </div>
  )
}

export default App