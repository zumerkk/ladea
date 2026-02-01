import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// --- LENIS SMOOTH SCROLL ---
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Connect Lenis to ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})
gsap.ticker.lagSmoothing(0)

// --- ANIMATION TIMELINES ---

window.addEventListener('load', () => {
    initIntroAnimation();
    initScrollAnimations();
});

function initIntroAnimation() {
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

    // 1. Curtain Reveal
    tl.to('.curtain-left', {
        x: '-100%',
        duration: 2.5,
        delay: 0.5
    }, 'start')
    .to('.curtain-right', {
        x: '100%',
        duration: 2.5,
        delay: 0.5
    }, 'start')
    
    // 2. Hero Content Fade In
    .to('.logo-text', {
        y: 0,
        opacity: 1,
        duration: 1.5,
        stagger: 0.1
    }, '-=1.0') // Overlap with curtain opening
    
    .to('.hero-sub', {
        y: 0,
        opacity: 1,
        duration: 1,
    }, '-=1.0');
}

function initScrollAnimations() {
    // Parallax for Hero Background
    gsap.to('.hero-bg img', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: '20%'
    });

    // Founder Section Parallax
    gsap.utils.toArray('[data-speed]').forEach(el => {
        const speed = el.getAttribute('data-speed');
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0
            },
            y: (i, target) => {
                return (1 - speed) * ScrollTrigger.maxScroll(window); 
            },
            ease: "none"
        });
    });
    
    // Founder Image Unmask/Scale
    gsap.from('.image-block img', {
        scrollTrigger: {
            trigger: '.founder-section',
            start: 'top 70%',
            end: 'bottom bottom',
            scrub: 1
        },
        scale: 1.2,
        opacity: 0.8
    });

    // Projects Section Fade Up
    const projects = gsap.utils.toArray('.project-item');
    projects.forEach(project => {
        gsap.from(project, {
            scrollTrigger: {
                trigger: project,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 1
        });
    });
}
