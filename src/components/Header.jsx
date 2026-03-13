import React, { use } from 'react'
import Logo from '../assets/images/logo.png';
import Gift from '../assets/images/colored-gift.gif';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


const Header = () => {

    useGSAP(() => {
        gsap.from('header', {
            y: '-25 %',
            opacity: 0,
            duration: 1.5,
            ease: 'power2.out',
        })
        gsap.from('.gift', {
            y: '-50 %',
            opacity: 0,
            duration: 2.5,
            ease: 'power2.out',
        })
    });



    return (
        <>
            <header className="sticky top-0 z-50 flex items-stretch justify-between gap-5 max-w-7xl m-auto p-6">
                <div className="flex items-center justify-between bg-sky-50/60 rounded-xl w-full px-4 py-3  backdrop-blur-sm drop-shadow-lg">
                    <img src={Logo} alt="Logo" className="max-w-36  drop-shadow-lg" />
                    <nav >
                        <ul className="flex items-center gap-9 font-medium tracking-tight">
                            <li>
                                <a href="#">Flavors</a>
                            </li>
                            <li>
                                <a href="#">Our Story</a>
                            </li>
                            <li>
                                <a href="#">How it's Made</a> 
                            </li>
                            <li>
                                <a href="#" className="flex items-center justify-between gap-2">Gifting
                                    <img src={Gift} alt="Gift" className="gift max-w-11 pb-2" />
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
                <a href="" className="flex items-center justify-center bg-sky-50/60 rounded-xl text-nowrap px-4 py-3 font-medium gap-3  backdrop-blur-sm drop-shadow-lg">
                    Explore Flavours
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="16" transform="matrix(-1 0 0 1 32 0)" fill="#FF6B57" />
                        <path d="M23 16H9M23 16L17 22M23 16L17 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </a>
            </header>
        </>
    )
}

export default Header