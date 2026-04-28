// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Global Purple Grid Injection
const purplePatternLayer = document.createElement('div');
purplePatternLayer.className = 'purple-pattern-overlay';
purplePatternLayer.id = 'purple-pattern';
document.body.prepend(purplePatternLayer);

// Custom Cursor Initialization
class CustomCursor {
  constructor() {
    this.dot = document.getElementById('cursor-dot');
    this.aura = document.getElementById('cursor-aura');
    this.text = this.aura.querySelector('.cursor-text');

    this.mouse = { x: 0, y: 0 };
    this.auraPos = { x: 0, y: 0 };

    this.init();
  }

  init() {
    // Listen to mouse movement
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      // Instantly move the dot
      gsap.set(this.dot, {
        x: this.mouse.x,
        y: this.mouse.y
      });

      // Move pattern background slightly for interactivity
      gsap.set('#interactive-bg', {
        x: -this.mouse.x * 0.05,
        y: -this.mouse.y * 0.05
      });

      // Dynamic Parallax for the purple dot matrix
      const purplePattern = document.getElementById('purple-pattern');
      if (purplePattern) {
        gsap.to(purplePattern, {
          x: -this.mouse.x * 0.02,
          y: -this.mouse.y * 0.02,
          duration: 1,
          ease: "power2.out"
        });
      }
    });

    // Lerp the aura
    gsap.ticker.add(() => {
      // Lerp logic (0.15 represents the friction/speed)
      this.auraPos.x += (this.mouse.x - this.auraPos.x) * 0.15;
      this.auraPos.y += (this.mouse.y - this.auraPos.y) * 0.15;

      gsap.set(this.aura, {
        x: this.auraPos.x,
        y: this.auraPos.y
      });
    });

    this.bindHoverEvents();
  }

  bindHoverEvents() {
    const hoverTargets = document.querySelectorAll('.hover-target, a, button');

    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        // Different behavior if it's a work card
        if (el.classList.contains('work-card')) {
          document.body.classList.add('hovering-card');
          const cursorOverride = el.getAttribute('data-cursor');
          if (cursorOverride) {
            this.text.innerText = cursorOverride;
          } else {
            this.text.innerText = "VIEW";
          }
        } else {
          document.body.classList.add('hovering-link');
        }
      });

      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering-link');
        document.body.classList.remove('hovering-card');
        this.text.innerText = "";
      });
    });
  }
}

// Initialize Custom Cursor
const cursor = new CustomCursor();

// --- Animations ---

// 1. Initial Timeline Sweep (Hero) & Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const eyes = document.querySelector('.preloader-eyes');
  
  if (preloader && eyes) {
    const preTl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloader, { opacity: 0, visibility: 'hidden', duration: 0.8, onComplete: triggerHero });
      }
    });

    // Blinking eye sequence (faster with opacity flickering)
    preTl.to(eyes, { opacity: 0.8, duration: 0.2, ease: "power2.inOut" })
         .to(eyes, { scaleY: 0.05, opacity: 0.3, duration: 0.05, yoyo: true, repeat: 3 }) 
         .to(eyes, { scaleY: 1, opacity: 1, duration: 0.1 })
         .to(eyes, { opacity: 0.2, duration: 0.05, yoyo: true, repeat: 5 })
         .to(eyes, { scaleY: 0.05, opacity: 0.1, duration: 0.05, yoyo: true, repeat: 1, delay: 0.2 })
         .to(eyes, { opacity: 0, scaleY: 1.2, duration: 0.3 });
  } else {
    triggerHero();
  }

  function triggerHero() {
    const tl = gsap.timeline();

    gsap.set('.intro-heading', { y: 30, opacity: 0 });
    gsap.set('.signature', { y: 20, opacity: 0 });

    tl.to('.intro-heading', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power2.out"
    })
    .to('.signature', {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    }, "-=0.6");
  }
});

// 2. Scroll Reveals (using attribute class .gs-reveal)
const revealElements = document.querySelectorAll('.gs-reveal');
revealElements.forEach((el) => {
  // Check if delay is set via class delay-1, delay-2, etc.
  let delay = 0;
  if (el.classList.contains('delay-1')) delay = 0.1;
  else if (el.classList.contains('delay-2')) delay = 0.2;
  else if (el.classList.contains('delay-3')) delay = 0.3;
  else if (el.classList.contains('delay-4')) delay = 0.4;

  gsap.fromTo(el,
    { autoAlpha: 0, y: 30 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      delay: delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    }
  );
});

// 2.5 Age Counter Level-Up Animation
ScrollTrigger.create({
  trigger: ".age-block",
  start: "top 85%",
  onEnter: () => {
    const counter = { val: 0 };
    gsap.to(counter, {
      val: 21,
      duration: 2,
      ease: "power3.out",
      onUpdate: () => {
        document.getElementById('age-counter').innerText = Math.round(counter.val);
      }
    });

    gsap.to('.xp-fill', {
      width: "100%",
      duration: 2,
      ease: "power3.inOut"
    });
  },
  once: true // Only animate level up once when seen
});

// 3. Navigation interaction (Animated Underline)
const navLinks = document.querySelectorAll('.nav-link');
const indicator = document.querySelector('.nav-indicator');

function updateIndicator(link) {
  if (!link) {
    indicator.style.width = '0';
    return;
  }
  const rect = link.getBoundingClientRect();
  const navRect = link.closest('.nav-links').getBoundingClientRect();

  indicator.style.width = `${rect.width}px`;
  indicator.style.transform = `translateX(${rect.left - navRect.left}px)`;
}

navLinks.forEach(link => {
  link.addEventListener('mouseenter', () => updateIndicator(link));
});

document.querySelector('.nav-links').addEventListener('mouseleave', () => {
  // reset to active link if any, else hide
  const activeLink = document.querySelector('.nav-link.active');
  updateIndicator(activeLink);
});

// Smooth Scroll to internal links mapped via href="#..."
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: targetElement, offsetY: 80 },
        ease: "power3.inOut"
      });
      // Update active state
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      updateIndicator(this);
    }
  });
});

// --- Cinematic Synthesizer (Web Audio API) ---
class SoundEngine {
  constructor() {
    this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    this.initListeners();
  }

  playTick() {
    if (this.audioCtx.state === 'suspended') return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1000, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.audioCtx.currentTime + 0.05);

    gain.gain.setValueAtTime(0, this.audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, this.audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.06);
  }

  async playThud() {
    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    // Deep heavy sine kick
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.audioCtx.currentTime + 0.2);

    gain.gain.setValueAtTime(0, this.audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.8, this.audioCtx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.3);
  }

  initListeners() {
    // Unlock Audio Matrix on first user gesture
    window.addEventListener('click', () => {
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
    }, { once: true });

    // Hook all interactive points dynamically
    document.querySelectorAll('.hover-target, a, button, .work-card').forEach(el => {
      el.addEventListener('mouseenter', () => this.playTick());
      el.addEventListener('click', () => this.playThud());
    });
  }
}

// Boot audio synthesizer
document.addEventListener("DOMContentLoaded", () => {
  new SoundEngine();

  // Profile Picture Mobile Toggle
  const profileWrapper = document.querySelector('.profile-pic-wrapper');
  if (profileWrapper) {
    profileWrapper.addEventListener('click', () => {
      profileWrapper.classList.toggle('toggled');
    });
  }
});
