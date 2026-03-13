import React from 'react'
import Caramel from '../assets/images/crispy-caramel.png'
import Cocoa from '../assets/images/dark-cocoa.png'
import Orange from '../assets/images/orange-zest-milk.png'
import Almond from '../assets/images/almond-crunch.png'
import Stamp from '../assets/images/stamp.png'
import CaramelOpen from '../assets/images/crispy-caramel-1.png'
import CocoaOpen from '../assets/images/dark-cocoa-1.png'
import OrangeOpen from '../assets/images/orange-zest-milk-1.png'
import AlmondOpen from '../assets/images/almond-crunch-1.png'

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";



gsap.registerPlugin(SplitText);

const HeroChocolates = ({ activeFlavor, setActiveFlavor }) => {

  useGSAP(() => {
    gsap.from('.caramel-choco', {
      y: '60%',
      scale: 0.8,
      duration: 1.5,
      ease: 'power2.out',
    });
    gsap.from('.cocoa-choco', {
      y: '40%',
      scale: 0.8,
      duration: 1.5,
      ease: 'power2.out',
    });
    gsap.from('.orange-choco', {
      y: '40%',
      scale: 0.8,
      duration: 1.5,
      ease: 'power2.out',
    });
    gsap.from('.almond-choco', {
      y: '60%',
      scale: 0.8,
      duration: 1.5,
      ease: 'power2.out',
    });
    gsap.from('.stamp', {
      scale: 2,
      opacity: 0,
      duration: 1.5,
      delay: 1,
      ease: 'power3.out',
    });

    SplitText.create('h1', {
      type: 'chars',
      onSplit(self) {
        gsap.from(self.chars, {
          scale: 1.3,
          opacity: 0,
          stagger: 0.08,
          ease: 'power3.out'
        })
      }
    });

    gsap.from('h2', {
      y: '20%',
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.5,
    });

  });


  return (
    <>

      <div className="text-center text-brown pt-20 pb-24">
        <h1 className="text-8xl font-bold leading-28">Four <span className="text-orange">Flavors</span></h1>
        <h2 className="font-medium text-[40px]">One Perfect Melt</h2>
      </div>
      <div className="flex justify-center items-start gap-6">
        <div
          onMouseEnter={() => setActiveFlavor('caramel')}
          onMouseLeave={() => setActiveFlavor(null)}>
          <img src={activeFlavor === 'caramel' ? CaramelOpen : Caramel} alt="Caramel" className='relative z-10 caramel-choco max-w-72.5 mt-18 drop-shadow-[0_10px_40px_rgba(255,107,87,0.5)]'
          />
        </div>
        <div
          onMouseEnter={() => setActiveFlavor('cocoa')}
          onMouseLeave={() => setActiveFlavor(null)}>
          <img src={activeFlavor === 'cocoa' ? CocoaOpen : Cocoa} alt="Cocoa" className='relative z-10 cocoa-choco max-w-72.5 drop-shadow-[0_10px_40px_rgba(72,156,211,0.5)]' />
        </div>
        <div
          onMouseEnter={() => setActiveFlavor('orange')}
          onMouseLeave={() => setActiveFlavor(null)}>
          <img src={activeFlavor === 'orange' ? OrangeOpen : Orange} alt="Orange" className='relative z-10 orange-choco max-w-72.5 drop-shadow-[0_10px_40px_rgba(253,211,38,0.5)]' />
        </div>
        <div
          onMouseEnter={() => setActiveFlavor('almond')}
          onMouseLeave={() => setActiveFlavor(null)}
          className='relative'>
          <img src={activeFlavor === 'almond' ? AlmondOpen : Almond} alt="Almond" className='relative z-10 almond-choco max-w-72.5 mt-18 drop-shadow-[0_10px_40px_rgba(157,156,61,0.5)]' />
          <img src={Stamp} alt="Stamp" className='stamp absolute z-10 max-w-37.5 -top-10 -left-20 transform rotate-32' />
        </div>
      </div>
    </>
  )
}

export default HeroChocolates