// Register GSAP ScrollTrigge
gsap.registerPlugin(ScrollTrigger);r

// 0. Video Queue Loop
const videoPlayer = document.getElementById('heroVideoPlayer');
const videoSources = [
    'assets/video/hero-loop-cinematic-1.mp4',
    'assets/video/hero-loop-cinematic-2.mp4',
    'assets/video/hero-loop-cinematic-3.mp4',
    'assets/video/hero-loop-cinematic-4.mp4'
];
let currentVideoIndex = 0;

function playNextVideo() {
    const source = videoPlayer.querySelector('source');
    source.src = videoSources[currentVideoIndex];
    videoPlayer.load();
    videoPlayer.play().catch(err => console.log('Video play failed:', err));
    currentVideoIndex = (currentVideoIndex + 1) % videoSources.length;
}

// Start the first video
playNextVideo();

// Play next video when current one ends
videoPlayer.addEventListener('ended', playNextVideo);

// 1. Image Reveal Animation
// beef up the effect with a little scale and a longer duration to feel buttery
gsap.utils.toArray('.img-reveal').forEach((container) => {
    const img = container.querySelector('img');
    gsap.from(img, {
        scrollTrigger: {
            trigger: container,
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 120,
        scale: 1.1,
        opacity: 0,
        duration: 2,
        ease: "power4.out"
    });

    // also fade in the title a moment later
    const title = container.querySelector('.info h2');
    if (title) {
        gsap.from(title, {
            scrollTrigger: container,
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 0.4,
            ease: "power4.out"
        });
    }
});

// 2. Modal Logic
const modal = document.getElementById("inquiryModal");
const btns = document.querySelectorAll(".open-modal");
const span = document.querySelector(".close-modal");

btns.forEach(btn => {
    btn.onclick = function() {
        const suiteName = this.closest('.suite-card').getAttribute('data-suite');
        document.getElementById("modalSuiteName").innerText = suiteName;
        document.getElementById("suiteInput").value = suiteName;
        // update the main heading as a reminder
        modal.querySelector('h2').innerText = `Request a Stay — ${suiteName}`;
        modal.style.display = "block";
        gsap.fromTo(modal, {opacity:0}, {opacity:1, duration:0.4});
    }
});

span.onclick = () => {
    gsap.to(modal, {opacity:0, duration:0.3, onComplete:() => modal.style.display='none'});
};
window.onclick = (event) => { if (event.target == modal) span.onclick(); };

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        span.onclick();
    }
});