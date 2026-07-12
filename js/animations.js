// GSAP ScrollTriggers and reveals

document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined') {
        console.log('GSAP available, setting up animations');
        // example scroll trigger:
        // gsap.from('.suite', { opacity: 0, y: 50, scrollTrigger: '.suite' });
    }
});