gsap.registerPlugin(ScrollTrigger);

const prologue = document.getElementById('prologue');
const enterBtn = document.getElementById('enter-btn');
const loading = document.getElementById('loading');
const content = document.querySelector('.prologue-content');

// Lock scroll awal
document.body.style.overflow = 'hidden';

enterBtn.addEventListener('click', () => {
    content.classList.add('hidden');
    loading.classList.remove('hidden');

    setTimeout(() => {
        gsap.to(prologue, {
            opacity: 0, 
            duration: 0.8, 
            onComplete: () => {
                prologue.style.display = 'none';
                document.body.style.overflow = 'auto';
                initTimeline();
            }
        });
    }, 1200); 
});

function initTimeline() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#main-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1
        }
    });

    // 1. Scene Awal
    tl.to("#text-1", { opacity: 1, filter: "blur(0px)", duration: 1 })
      .to("#text-1", { opacity: 0, filter: "blur(15px)", y: -100, duration: 1 }, "+=1")
      .to("#bg-group-1", { yPercent: -50, duration: 2 }, "<") // Geser bg 1 ke atas, memunculkan bg 2

    // 2. Scene Frieren
    tl.to("#text-2", { opacity: 1, filter: "blur(0px)", duration: 1 })
      .to("#text-2", { opacity: 0, filter: "blur(15px)", duration: 1 }, "+=1.5")

    // 3. Scene Video
    tl.set("#bg-group-2", { opacity: 1 })
      .set("#bg-group-1", { opacity: 0 });

    const video = document.getElementById('vid3');
    let vidObj = { p: 0 };
    
    // Scrubbing video react on scroll
    tl.to(vidObj, {
        p: 1,
        duration: 4,
        ease: "none",
        onUpdate: () => {
            if (video.duration) {
                video.currentTime = vidObj.p * video.duration;
            }
        }
    });

    // 4. Scene Himmel
    tl.set("#bg4", { opacity: 1 })
      .to("#text-3", { opacity: 1, filter: "blur(0px)", duration: 1 })
      .to("#text-3", { opacity: 0, filter: "blur(15px)", duration: 1 }, "+=1.5");

    // 5. Outro
    tl.to("#bg-black", { opacity: 1, duration: 1 })
      .to("#text-4 .final-text", { opacity: 1, filter: "blur(0px)", duration: 1 })
      .to("#text-4 .author-text", { opacity: 1, filter: "blur(0px)", duration: 0.5 });
}