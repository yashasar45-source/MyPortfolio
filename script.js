// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    document.getElementById('navLinks').classList.remove('open');
  });
});

// Mobile menu
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 20px rgba(0,0,0,.4)' : 'none';
});

// Typing effect
const phrases = ['Electronics & IoT Engineer', 'Embedded Systems Developer', 'Hardware Hacker', 'Cloud-Connected Builder'];
let pi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');
function typeLoop() {
  const phrase = phrases[pi];
  typedEl.textContent = deleting ? phrase.substring(0, ci--) : phrase.substring(0, ci++);
  if (!deleting && ci > phrase.length) { deleting = true; setTimeout(typeLoop, 1500); return; }
  if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; setTimeout(typeLoop, 400); return; }
  setTimeout(typeLoop, deleting ? 50 : 90);
}
typeLoop();

// Scroll reveal + counter animation
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // animate counters inside
      entry.target.querySelectorAll('.stat-num').forEach(el => animateCounter(el));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

function animateCounter(el) {
  const target = +el.dataset.target;
  let val = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    val += step;
    if (val >= target) { el.textContent = target; clearInterval(timer); }
    else el.textContent = val;
  }, 40);
}

// Particles canvas
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.r = Math.random() * 2 + 1;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(108,99,255,0.6)';
    ctx.fill();
  }
}
const count = Math.min(80, Math.floor(window.innerWidth / 15));
for (let i = 0; i < count; i++) particles.push(new Particle());

function connect() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 120) {
        ctx.strokeStyle = `rgba(0,212,255,${1 - d / 120})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connect();
  requestAnimationFrame(animate);
}
animate();

// Project details data
const projectData = {
  plant: {
    title: 'Plant Health Monitoring System',
    intro: 'ESP32-based plant health monitor tracking humidity, soil moisture and light. Automatic water pump control with mobile monitoring.',
    principle: 'Sensors read soil moisture, ambient humidity/temperature (DHT11) and light (LDR). The ESP32 processes readings and controls a relay-driven water pump automatically. Data is published over Wi-Fi/MQTT for mobile monitoring.',
    components: ['ESP32 DevKit', 'DHT11', 'Soil Moisture Sensor', 'LDR', 'Relay Module', 'Water Pump', 'Jumper Wires'],
    technologies: ['ESP32', 'C++', 'MQTT', 'Arduino IDE'],
    github: 'https://github.com'
  },
  postal: {
    title: 'Smart Postal Sorting System',
    intro: 'Arduino-based automatic sorting of black and white objects using IR sensor and servo motor actuation.',
    principle: 'An IR sensor detects the color of an object on a conveyor. The Arduino classifies it and actuates a servo motor to route the object into the correct bin.',
    components: ['Arduino Uno', 'IR Sensor', 'Servo Motor', 'Conveyor (DC motor)', 'Power Supply'],
    technologies: ['Arduino', 'C++', 'Embedded Systems'],
    github: 'https://github.com'
  },
  spotify: {
    title: 'ESP32 Spotify Display',
    intro: 'ESP32 with ST7735 TFT display showing live Spotify song info (title, artist, album art) over Bluetooth.',
    principle: 'The ESP32 connects to a phone over Bluetooth, receives now-playing track metadata, and renders it on an ST7735 TFT display including album art.',
    components: ['ESP32', 'ST7735 TFT Display', 'Jumper Wires', 'Power Supply'],
    technologies: ['ESP32', 'Bluetooth', 'C++', 'TFT_eSPI'],
    github: 'https://github.com'
  },
  bussid: {
    title: 'BUSSID Bluetooth Steering Controller',
    intro: 'Wireless steering controller for Bus Simulator Indonesia (BUSSID) using ESP32, 10K potentiometer and BLE gamepad emulation.',
    principle: 'A 10K potentiometer reads steering angle. The ESP32 emulates a BLE gamepad and sends axis data wirelessly to the phone running BUSSID, enabling wireless steering.',
    components: ['ESP32', '10K Potentiometer', 'Push Buttons (optional)', 'Battery', 'Enclosure'],
    technologies: ['ESP32', 'BLE', 'C++', 'Arduino IDE'],
    github: 'https://github.com'
  }
};

function openModal(key) {
  const d = projectData[key];
  if (!d) return;
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <h2>${d.title}</h2>
    <h3>Introduction</h3>
    <p>${d.intro}</p>
    <h3>Working Principle</h3>
    <p>${d.principle}</p>
    <h3>Components Used</h3>
    <ul>${d.components.map(c => `<li>${c}</li>`).join('')}</ul>
    <h3>Circuit / Wiring Diagram</h3>
    <div class="placeholder">[ Circuit diagram image placeholder ]</div>
    <h3>Project Photographs</h3>
    <div class="placeholder">[ Project photos placeholder ]</div>
    <h3>Technologies Used</h3>
    <div class="tech-tags">${d.technologies.map(t => `<span>${t}</span>`).join('')}</div>
    <h3>Repository</h3>
    <a href="${d.github}" target="_blank" rel="noopener" class="btn btn-primary" style="display:inline-block;margin-top:8px;">View on GitHub →</a>
  `;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('.view-details').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.project));
});
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBackdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Copy email
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const status = document.getElementById('copyStatus');
    try {
      await navigator.clipboard.writeText('yashasar45@gmail.com');
      status.textContent = '✓ Email copied to clipboard';
    } catch (e) {
      status.textContent = 'Email: yashasar45@gmail.com';
    }
    setTimeout(() => { status.textContent = ''; }, 2500);
  });
}

// Contact form
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Sending...';
  setTimeout(() => {
    status.textContent = '✓ Message sent! I\'ll get back to you soon.';
    e.target.reset();
  }, 900);
});