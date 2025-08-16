import React, { useEffect, useRef } from 'react';
import "../style/Hero.css";
import biteHub1 from "../images/bitehub-bg-1.png";
import biteHub2 from "../images/bitehub-bg-2.png";
import biteHub3 from "../images/bitehub-bg-3.png";
import biteHub4 from "../images/bitehub-bg-4.png";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial states
            gsap.set(".hero-content > *", { y: 30, opacity: 0 });
            gsap.set(".biteHub1", { scale: 0.7, opacity: 0, filter: "blur(4px)" });
            gsap.set(".biteHub2", { x: -80, opacity: 0, filter: "blur(4px)" });
            gsap.set(".biteHub3", { y: 80, opacity: 0, filter: "blur(4px)" });
            gsap.set(".biteHub4", { x: 80, opacity: 0, filter: "blur(4px)" });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });

            // Modern text reveal with staggered fade
            tl.to(".hero-content > *", {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out"
            });

            // Smooth parallax-style image reveals
            tl.to(".biteHub1", {
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "expo.out"
            }, "-=0.6");

            tl.to([".biteHub2", ".biteHub4"], {
                x: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            }, "-=0.8");

            tl.to(".biteHub3", {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1,
                ease: "power3.out"
            }, "-=0.8");

            // Modern micro-interactions
            tl.to(".biteHub1", {
                rotation: 5,
                yoyo: true,
                repeat: 1,
                duration: 0.8,
                ease: "sine.inOut"
            }, "+=0.5");

            // Continuous subtle floating
            gsap.to(".biteHub1", {
                y: "+=10",
                rotation: "+=2",
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            gsap.to(".biteHub2", {
                y: "+=8",
                rotation: "-=1",
                duration: 3.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 0.2
            });

            gsap.to(".biteHub3", {
                y: "+=12",
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 0.4
            });

            gsap.to(".biteHub4", {
                y: "+=6",
                rotation: "+=1.5",
                duration: 3.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 0.3
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="hero-section" ref={heroRef}>
            <div className="box-shadow-bottom"></div>
            <div className="hero-content">
                <p className="hero-heading-primary">Hungry?</p>
                <p className="hero-heading-secondary">We Got You!</p>
                <p className="hero-subheading">Because You Deserve Tasty</p>
                <p className="hero-text-description">
                    Every bite is a story — baked, grilled, and crafted with love.
                    Whether it's pizza, burgers, shawarmas, or chilled drinks,
                    we serve happiness in every order.
                </p>
                <div className="hero-button-group">
                    <a href="#" className='hero-btn-order-now'>Order Now</a>
                    <a href="" className='hero-btn-deals'>Deals</a>
                </div>
            </div>
            <div className="hero-section-imgs">
                <div className="section-imgs">
                    <img className='biteHub3' src={biteHub3} alt="Shawarma" />
                    <div className="biteHub1-wrapper">
                        <img className='biteHub1' src={biteHub1} alt="Pizza slice" />
                        <img className='biteHub2' src={biteHub2} alt="Burger" />
                        <img className='biteHub4' src={biteHub4} alt="Drinks" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero;