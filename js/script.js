// Page hamesha top se khule
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);
window.addEventListener('load', function () {
    window.scrollTo(0, 0);
    setTimeout(function () { window.scrollTo(0, 0); }, 100);
    setTimeout(function () { window.scrollTo(0, 0); }, 300);
});

/* ================= MOBILE SIDEBAR LOGIC ================= */
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose = document.getElementById('sidebarClose');

function openSidebar() {
    if (sidebar && sidebarOverlay) {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}
function closeSidebar() {
    if (sidebar && sidebarOverlay) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

if (hamburger && sidebar && sidebarOverlay && sidebarClose) {
    hamburger.addEventListener('click', openSidebar);
    sidebarClose.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
}


/* ================= HEADER SCROLL ANIMATION ================= */

document.addEventListener('DOMContentLoaded', function () {

    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    window.addEventListener('scroll', function () {

        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

    });

});


/* ================= ACCORDION UNIVERSAL LOGIC ================= */
// Yeh function HTML ke onclick se trigger hota hai. About aur Services dono alag alag kaam karenge
function toggleAccordion(listId, chevronId) {
    const list = document.getElementById(listId);
    const chevron = document.getElementById(chevronId);

    if (list && chevron) {
        if (list.classList.contains('hidden')) {
            list.classList.remove('hidden');
            list.classList.add('flex');
            chevron.classList.add('rotate-180');
        } else {
            list.classList.add('hidden');
            list.classList.remove('flex');
            chevron.classList.remove('rotate-180');
        }
    }
}

/* ================= BACKGROUND PARTICLES ================= */
const canvas = document.getElementById('particle-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [], W, H;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.r = Math.random() * 1.8 + 0.5;
            this.c = Math.random() > 0.5 ? '70,183,123' : '97,206,112';
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > W) this.vx *= -1;
            if (this.y < 0 || this.y > H) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.c}, 0.55)`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 60; i++) particles.push(new Particle());

    let mouseX = -1000, mouseY = -1000;
    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateParticles() {
        ctx.clearRect(0, 0, W, H);

        particles.forEach(p => {
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const dist = Math.hypot(dx, dy);

            if (dist < 180 && dist > 0) {
                p.x += (dx / dist) * 0.6;
                p.y += (dy / dist) * 0.6;
            }
            p.update();
            p.draw();
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);

                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(70, 183, 123, ${0.18 * (1 - dist / 140)})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

/* ============================================================
   PREMIUM HERO — VIDEO SYNC (Text + Btn + Desc) - No Dots
============================================================ */

const data = [
    {
        title: "Offset Printing",
        desc: "Offset printing is a high-quality, cost-effective method ideal for large volumes.",
        btnText: "Offset Printing",
        link: "offset-printing.html"
    },
    {
        title: "Roll to Roll Labels",
        desc: "Roll-to-roll label printing is an efficient, high-speed solution for producing custom labels in bulk.",
        btnText: "Roll to Roll Labels",
        link: "roll-to-roll.html"
    },
    {
        title: "Flexible Printing",
        desc: "Flexible printing offers versatile, efficient solutions for packaging and custom designs.",
        btnText: "Flexible Printing",
        link: "flexible-packaging.html"
    },
    {
        title: "Tissue Conversion",
        desc: "Tissue conversion transforms raw tissue paper into finished products like napkins, facial tissues, and paper towels.",
        btnText: "Tissue Conversion",
        link: "tissue-conversion.html"
    },
    {
        title: "Plastic Packaging",
        desc: "Plastic packaging is a versatile, durable, and cost-effective solution for preserving and protecting products.",
        btnText: "Plastic Packaging",
        link: "plastic-packaging.html"
    },
    {
        title: "Laminated Tubes",
        desc: "Laminated tubes are durable, lightweight packaging solutions ideal for cosmetics, pharmaceuticals, and food products.",
        btnText: "Laminated Tubes",
        link: "laminated-tubes.html"
    }
];

const typedElement = document.getElementById('typedText');
const descElement = document.getElementById('dynamicDesc');
const btnStart = document.getElementById('dynamicBtnStart');
const btnStartText = document.getElementById('btnStartText');
const dynamicVideo = document.getElementById('dynamicVideo');

let phraseIndex = -1;
let charIndex = 0;
let typingTimer = null;

/* ---------- Typing Animation ---------- */
function typeTitle() {
    if (!typedElement) return;

    const currentTitle = data[phraseIndex].title;
    typedElement.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex < currentTitle.length) {
        typingTimer = setTimeout(typeTitle, 70);
    }
}

/* ---------- Change Content (Title, Desc, Button) ---------- */
function changeContent(index) {
    if (phraseIndex === index) return;

    phraseIndex = index;
    const item = data[index];

    // 1. Update Typing Title
    clearTimeout(typingTimer);
    charIndex = 0;
    typedElement.textContent = "";
    typeTitle();

    // 2. Update Paragraph (Fade effect)
    descElement.style.opacity = '0';
    setTimeout(() => {
        descElement.textContent = item.desc;
        descElement.style.opacity = '1';
    }, 300);

    // 3. Update Dynamic Button
    btnStartText.style.opacity = '0';
    setTimeout(() => {
        btnStart.href = item.link;
        btnStartText.textContent = item.btnText;
        btnStartText.style.opacity = '1';
    }, 300);
}

/* ---------- Video Time Sync ---------- */
if (dynamicVideo) {
    dynamicVideo.addEventListener('timeupdate', function () {
        if (!dynamicVideo.duration) return;

        const timePerText = dynamicVideo.duration / data.length;
        const currentIndex = Math.floor(dynamicVideo.currentTime / timePerText);

        if (currentIndex !== phraseIndex && currentIndex < data.length) {
            changeContent(currentIndex);
        }
    });
}

/* ---------- Init & Force Autoplay Fix ---------- */
if (dynamicVideo && typedElement) {
    // 1. Video ko play karne ki koshish karo
    let playPromise = dynamicVideo.play();

    if (playPromise !== undefined) {
        playPromise.then(_ => {
            // Autoplay successfully shuru ho gaya
        }).catch(error => {
            // Agar mobile ne block kiya, to mute karke wapis try karo
            dynamicVideo.muted = true;
            dynamicVideo.play();
        });
    }

    // 2. User interaction par video play (Agar browser ne bilkul block kar diya ho)
    document.body.addEventListener('click', function () {
        if (dynamicVideo.paused) {
            dynamicVideo.play();
        }
    }, { once: true });
}

/* ============================================================
   INNER PAGES TYPING EFFECT
============================================================ */

function typeInnerPagesEffect() {

    const typingElement = document.getElementById('offsetTypedText');

    // Agar typing element page par nahi hai to stop
    if (!typingElement) return;

    const currentUrl = window.location.pathname.toLowerCase();
    const pageTitle = document.title.toLowerCase();

    let phrase = "& Folding Cartons";

    if (currentUrl.includes("about") || pageTitle.includes("about")) {
        phrase = "Brand Packaging";
    }
    else if (currentUrl.includes("laminated") || pageTitle.includes("laminated")) {
        phrase = "& Barrier Protection";
    }
    else if (currentUrl.includes("plastic") || pageTitle.includes("plastic")) {
        phrase = "& Durable Solutions";
    }
    else if (currentUrl.includes("tissue") || pageTitle.includes("tissue")) {
        phrase = "& Exceptional Quality";
    }
    else if (currentUrl.includes("flexible") || pageTitle.includes("flexible")) {
        phrase = "& Sustainability";
    }
    else if (currentUrl.includes("roll-to-roll") || pageTitle.includes("roll to roll")) {
        phrase = "& Special Finishes";
    }

    let idx = 0;
    let deleting = false;

    function type() {

        if (!deleting) {

            typingElement.textContent = phrase.substring(0, idx + 1);
            idx++;

            if (idx === phrase.length) {
                deleting = true;
                setTimeout(type, 2500);
                return;
            }

            setTimeout(type, 100);

        } else {

            typingElement.textContent = phrase.substring(0, idx - 1);
            idx--;

            if (idx === 0) {
                deleting = false;
                setTimeout(type, 500);
                return;
            }

            setTimeout(type, 40);
        }
    }

    typingElement.textContent = "";
    setTimeout(type, 500);
}


/* Start typing on inner pages */
document.addEventListener('DOMContentLoaded', function () {

    const innerTypingElement = document.getElementById('offsetTypedText');
    const homeVideo = document.getElementById('dynamicVideo');

    if (innerTypingElement && !homeVideo) {
        typeInnerPagesEffect();
    }

});

/* ============================================================
   CLEAN BRANDS MARQUEE INJECTION (3 ROWS)
============================================================ */
const partnerLogos = [
    "images/brand1.png", "images/brand2.png", "images/brand3.png", "images/brand4.png",
    "images/brand5.png", "images/brand6.png", "images/brand7.png", "images/brand8.png",
    "images/brand9.png", "images/brand10.png", "images/brand11.png", "images/brand12.png",
    "images/brand13.png", "images/brand14.png", "images/brand15.png", "images/brand16.png",
    "images/brand17.png", "images/brand18.png", "images/brand19.png", "images/brand20.png",
    "images/brand21.png", "images/brand22.png", "images/brand23.png", "images/brand24.png",
    "images/brand25.png", "images/brand26.png", "images/brand27.png", "images/brand28.png",
    "images/brand29.png", "images/brand30.png", "images/brand31.png", "images/brand32.png",
    "images/brand33.png", "images/brand34.png", "images/brand35.png", "images/brand36.png",
    "images/brand37.png", "images/brand38.png", "images/brand39.png", "images/brand40.png",
    "images/brand41.png", "images/brand42.png", "images/brand43.png", "images/brand44.png",
    "images/brand45.png", "images/brand46.png", "images/brand47.png", "images/brand48.png",
    "images/brand49.png", "images/brand50.png", "images/brand51.png", "images/brand52.png",
    "images/brand53.png", "images/brand54.png", "images/brand55.png", "images/brand56.png",
    "images/brand57.png", "images/brand58.png", "images/brand59.png", "images/brand60.png",
    "images/brand61.png", "images/brand62.png", "images/brand63.png", "images/brand64.png",
    "images/brand65.png", "images/brand66.png", "images/brand67.png", "images/brand68.png",
    "images/brand69.png", "images/brand70.png", "images/brand71.png", "images/brand72.png",
    "images/brand76.png", "images/brand77.png", "images/brand78.png", "images/brand79.png",
    "images/brand80.png", "images/brand81.png", "images/brand82.png", "images/brand83.png",
    "images/brand84.png", "images/brand85.png"
];

const marquee1 = document.getElementById('brand-marquee-1');
const marquee2 = document.getElementById('brand-marquee-2');
const marquee3 = document.getElementById('brand-marquee-3');

if (marquee1 && marquee2 && marquee3 && partnerLogos.length > 0) {
    const totalLogos = partnerLogos.length;
    const chunkSize = Math.ceil(totalLogos / 3);

    const row1Logos = partnerLogos.slice(0, chunkSize);
    const row2Logos = partnerLogos.slice(chunkSize, chunkSize * 2);
    const row3Logos = partnerLogos.slice(chunkSize * 2);

    const createImagesHTML = (logosArray) => {
        const images = logosArray.map(src => `
            <img src="${src}" alt="Partner Logo" class="marquee-logo" loading="lazy">
        `).join('');
        return images + images;
    };

    marquee1.innerHTML = createImagesHTML(row1Logos);
    marquee2.innerHTML = createImagesHTML(row2Logos);
    marquee3.innerHTML = createImagesHTML(row3Logos);
}

/* ============================================================
   BACK TO TOP BUTTON & SCROLL ANIMATIONS
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.remove('opacity-0', 'invisible', 'translate-y-8');
                backToTopBtn.classList.add('opacity-100', 'visible', 'translate-y-0');
            } else {
                backToTopBtn.classList.add('opacity-0', 'invisible', 'translate-y-8');
                backToTopBtn.classList.remove('opacity-100', 'visible', 'translate-y-0');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {

            // 1. Hero Section
            if (entry.target.classList.contains('hero-section')) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('replay-hero');
                } else {
                    entry.target.classList.remove('replay-hero');
                }
            }

            // 2. About Section
            if (entry.target.id === 'about') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('about-active');
                } else {
                    entry.target.classList.remove('about-active');
                }
            }

            // 3. Video Section
            if (entry.target.id === 'video-section') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('video-section-active');
                } else {
                    entry.target.classList.remove('video-section-active');
                }
            }

            // 4. Quality Section
            if (entry.target.id === 'quality') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('quality-active');
                } else {
                    entry.target.classList.remove('quality-active');
                }
            }

            // 5. Clients Section
            if (entry.target.id === 'clients') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('clients-active');
                } else {
                    entry.target.classList.remove('clients-active');
                }
            }

            // 6. Contact Section (NAYA ADD KIYA HAI)
            if (entry.target.id === 'contact') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('contact-active');
                } else {
                    entry.target.classList.remove('contact-active');
                }
            }
            // ============================================================
            // OUR STORY PAGE OBSERVER (SIRF IS PAGE KE LIYE)
            // ============================================================

            // 1. Hero Section (Our Story Page)
            if (entry.target.classList.contains('h-[50vh]') || entry.target.querySelector('h1')?.textContent.includes('Our Story')) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('page-active');
                } else {
                    entry.target.classList.remove('page-active');
                }
            }

            // 2. Journey Section
            if (entry.target.id === 'journey') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('journey-active');
                } else {
                    entry.target.classList.remove('journey-active');
                }
            }
            // ============================================================
            // OUR STORY PAGE ANIMATIONS (IDs ke sath)
            // ============================================================

            // 1. Hero
            if (entry.target.id === 'story-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // 2. Journey
            if (entry.target.id === 'journey') {
                if (entry.isIntersecting) entry.target.classList.add('journey-active');
                else entry.target.classList.remove('journey-active');
            }

            // 3. Milestones
            if (entry.target.id === 'story-milestones') {
                if (entry.isIntersecting) entry.target.classList.add('milestones-active');
                else entry.target.classList.remove('milestones-active');
            }

            // 4. Mission & Vision
            if (entry.target.id === 'story-mission') {
                if (entry.isIntersecting) entry.target.classList.add('mission-active');
                else entry.target.classList.remove('mission-active');
            }

            // 5. Core Values
            if (entry.target.id === 'story-values') {
                if (entry.isIntersecting) entry.target.classList.add('values-active');
                else entry.target.classList.remove('values-active');
            }

            // 6. CEO Quote
            if (entry.target.id === 'story-ceo') {
                if (entry.isIntersecting) entry.target.classList.add('ceo-active');
                else entry.target.classList.remove('ceo-active');
            }
            // ============================================================
            // OUR MANAGEMENT PAGE ANIMATIONS
            // ============================================================

            // Hero
            if (entry.target.id === 'mgmt-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // Chairman
            if (entry.target.id === 'mgmt-chairman') {
                if (entry.isIntersecting) entry.target.classList.add('chairman-active');
                else entry.target.classList.remove('chairman-active');
            }

            // CEO
            if (entry.target.id === 'mgmt-ceo') {
                if (entry.isIntersecting) entry.target.classList.add('ceo-active');
                else entry.target.classList.remove('ceo-active');
            }

            // Management Team
            if (entry.target.id === 'mgmt-team') {
                if (entry.isIntersecting) entry.target.classList.add('team-active');
                else entry.target.classList.remove('team-active');
            }
            // ============================================================
            // COMPANY PROFILE PAGE ANIMATIONS
            // ============================================================

            // Hero
            if (entry.target.id === 'profile-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // Overview
            if (entry.target.id === 'overview') {
                if (entry.isIntersecting) entry.target.classList.add('overview-active');
                else entry.target.classList.remove('overview-active');
            }

            // Leadership
            if (entry.target.id === 'profile-leadership') {
                if (entry.isIntersecting) entry.target.classList.add('leadership-active');
                else entry.target.classList.remove('leadership-active');
            }

            // Corporate Info
            if (entry.target.id === 'profile-corporate') {
                if (entry.isIntersecting) entry.target.classList.add('corporate-active');
                else entry.target.classList.remove('corporate-active');
            }
            // ============================================================
            // OFFSET PRINTING PAGE ANIMATIONS
            // ============================================================

            // 1. Hero
            if (entry.target.id === 'hero-offset') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // 2. Why Choose Us (Tabs)
            if (entry.target.id === 'why-choose-us') {
                if (entry.isIntersecting) entry.target.classList.add('tabs-active');
                else entry.target.classList.remove('tabs-active');
            }

            // 3. Industries
            if (entry.target.id === 'industries') {
                if (entry.isIntersecting) entry.target.classList.add('industries-active');
                else entry.target.classList.remove('industries-active');
            }

            // 4. Showcase
            if (entry.target.id === 'showcase') {
                if (entry.isIntersecting) entry.target.classList.add('showcase-active');
                else entry.target.classList.remove('showcase-active');
            }

            // 5. Need Help
            if (entry.target.id === 'help') {
                if (entry.isIntersecting) entry.target.classList.add('help-active');
                else entry.target.classList.remove('help-active');
            }

            // 6. Process
            if (entry.target.id === 'process') {
                if (entry.isIntersecting) entry.target.classList.add('process-active');
                else entry.target.classList.remove('process-active');
            }

            // 7. Free Consultation
            if (entry.target.id === 'free-consultation') {
                if (entry.isIntersecting) entry.target.classList.add('consult-active');
                else entry.target.classList.remove('consult-active');
            }
            // ============================================================
            // TUBE SIZES SECTION ANIMATION
            // ============================================================
            if (entry.target.id === 'tube-sizes') {
                if (entry.isIntersecting) {
                    entry.target.classList.add('sizes-active');
                } else {
                    entry.target.classList.remove('sizes-active');
                }
            }
            // ============================================================
            // QUALITY PAGE ANIMATIONS
            // ============================================================

            // 1. Hero
            if (entry.target.id === 'quality-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // 2. Certified Section
            if (entry.target.id === 'certified-section') {
                if (entry.isIntersecting) entry.target.classList.add('certified-active');
                else entry.target.classList.remove('certified-active');
            }

            // 3. Quality Gallery
            if (entry.target.id === 'quality-gallery') {
                if (entry.isIntersecting) entry.target.classList.add('gallery-active');
                else entry.target.classList.remove('gallery-active');
            }

            // 4. Policy Pillars
            if (entry.target.id === 'quality-pillars') {
                if (entry.isIntersecting) entry.target.classList.add('pillars-active');
                else entry.target.classList.remove('pillars-active');
            }

            // 5. CTA
            if (entry.target.id === 'quality-cta') {
                if (entry.isIntersecting) entry.target.classList.add('cta-active');
                else entry.target.classList.remove('cta-active');
            }
            // ============================================================
            // CONTACT PAGE ANIMATIONS
            // ============================================================

            // 1. Hero
            if (entry.target.id === 'contact-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // 2. Contact Info Cards
            if (entry.target.id === 'contact-cards') {
                if (entry.isIntersecting) entry.target.classList.add('cards-active');
                else entry.target.classList.remove('cards-active');
            }

            // 3. Contact Form + Map
            if (entry.target.id === 'contact-form-section') {
                if (entry.isIntersecting) entry.target.classList.add('form-active');
                else entry.target.classList.remove('form-active');
            }

            // 4. CTA Section
            if (entry.target.id === 'contact-cta') {
                if (entry.isIntersecting) entry.target.classList.add('cta-active');
                else entry.target.classList.remove('cta-active');
            }
            // ============================================================
            // PRIVACY POLICY PAGE ANIMATIONS
            // ============================================================

            // 1. Hero
            if (entry.target.id === 'privacy-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // 2. Content
            if (entry.target.id === 'privacy-content') {
                if (entry.isIntersecting) entry.target.classList.add('content-active');
                else entry.target.classList.remove('content-active');
            }
                        // ============================================================
            // TERMS OF SERVICE PAGE ANIMATIONS
            // ============================================================

            // 1. Hero
            if (entry.target.id === 'terms-hero') {
                if (entry.isIntersecting) entry.target.classList.add('hero-active');
                else entry.target.classList.remove('hero-active');
            }

            // 2. Content
            if (entry.target.id === 'terms-content') {
                if (entry.isIntersecting) entry.target.classList.add('content-active');
                else entry.target.classList.remove('content-active');
            }
                        // ============================================================
            // COMPANY PROFILE - NEW SECTIONS ANIMATIONS
            // ============================================================
            
            // 1. Divisions Section
            if (entry.target.id === 'divisions') {
                if (entry.isIntersecting) entry.target.classList.add('active');
                else entry.target.classList.remove('active');
            }

            // 2. Legacy Section
            if (entry.target.id === 'legacy') {
                if (entry.isIntersecting) entry.target.classList.add('active');
                else entry.target.classList.remove('active');
            }

            // 3. Bottom Info Section
            if (entry.target.id === 'info-bottom') {
                if (entry.isIntersecting) entry.target.classList.add('active');
                else entry.target.classList.remove('active');
            }

            // 4. Universal Reveal Classes (Cards, Images, etc.)
            if (entry.target.classList.contains('reveal-up') || 
                entry.target.classList.contains('reveal-left') || 
                entry.target.classList.contains('reveal-right')) {
                if (entry.isIntersecting) entry.target.classList.add('active');
                else entry.target.classList.remove('active');
            }
            
        });
    }, observerOptions);

    // Sab sections observe karein
    document.querySelectorAll('.fade-in-section, .hero-section, #about, #video-section, #quality, #clients, #contact, #story-hero, #journey, #story-milestones, #story-mission, #story-values, #story-ceo, #mgmt-hero, #mgmt-chairman, #mgmt-ceo, #mgmt-team, #profile-hero, #overview, #profile-leadership, #profile-corporate, #hero-offset, #why-choose-us, #industries, #showcase, #help, #process, #free-consultation, #tube-sizes, #quality-hero, #certified-section, #quality-gallery, #quality-pillars, #quality-cta, #contact-hero, #contact-cards, #contact-form-section, #contact-cta, #privacy-hero, #privacy-content, #terms-hero, #terms-content, #divisions, #legacy, #info-bottom, .reveal-up, .reveal-left, .reveal-right').forEach(section => {
        scrollObserver.observe(section);
    });
});
/* ============================================================
   INTERACTIVE TABS LOGIC (WHY CHOOSE US)
============================================================ */
function openTab(tabName) {
    var i, tabcontent, tabbuttons;

    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    tabbuttons = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tabbuttons.length; i++) {
        tabbuttons[i].classList.remove("active-tab");
        tabbuttons[i].style.backgroundColor = "transparent";
        tabbuttons[i].style.borderLeft = "none";
        tabbuttons[i].style.borderBottom = "none";

        var icon = tabbuttons[i].querySelector('.tab-icon');
        if (icon) {
            icon.style.backgroundColor = "#f3f4f6"; // Gray 100
            icon.style.color = "#9ca3af"; // Gray 400
        }

        var text = tabbuttons[i].querySelector('.tab-text');
        if (text) {
            text.style.color = "#1f2937"; // Gray 800
        }
    }

    var activeContent = document.getElementById(tabName);
    if (activeContent) {
        activeContent.style.display = "block";
    }

    var activeBtn = document.getElementById("btn-" + tabName);
    if (activeBtn) {
        activeBtn.classList.add("active-tab");
        activeBtn.style.backgroundColor = "#FAFBF9";
        if (window.innerWidth < 768) {
            activeBtn.style.borderLeft = "none";
            activeBtn.style.borderBottom = "4px solid #46B77B";
        } else {
            activeBtn.style.borderLeft = "4px solid #46B77B";
            activeBtn.style.borderBottom = "none";
        }

        var activeIcon = activeBtn.querySelector('.tab-icon');
        if (activeIcon) {
            activeIcon.style.backgroundColor = "#46B77B";
            activeIcon.style.color = "#ffffff";
        }

        var activeText = activeBtn.querySelector('.tab-text');
        if (activeText) {
            activeText.style.color = "#46B77B";
        }
    }
}

// Page Load Hote Hi Default Tab (Tab 1) Show Karein
document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('tab1') && document.getElementById('btn-tab1')) {
        openTab('tab1');
    }
});

function toggleProcessReveal(revealId, cardId) {
    const content = document.getElementById(revealId);
    const card = document.getElementById(cardId);
    const title = card.querySelector('.card-title');
    const icon = card.querySelector('.card-icon');
    const iconInner = card.querySelector('.card-icon i');
    const text = card.querySelector('.card-text');

    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        card.classList.remove('bg-white/60', 'border-gray-200/80');
        card.classList.add('bg-[#050806]', 'border-white/10', 'shadow-2xl');
        title.classList.remove('text-[#0A0C12]');
        title.classList.add('text-white');
        icon.classList.remove('border-gray-300');
        icon.classList.add('border-[#46B77B]', 'bg-[#46B77B]');
        iconInner.classList.remove('text-gray-500', 'fa-plus');
        iconInner.classList.add('text-white', 'fa-times', 'rotate-90');
        text.classList.remove('text-gray-500');
        text.classList.add('text-gray-400');
    } else {
        content.classList.add('hidden');
        card.classList.add('bg-white/60', 'border-gray-200/80');
        card.classList.remove('bg-[#050806]', 'border-white/10', 'shadow-2xl');
        title.classList.add('text-[#0A0C12]');
        title.classList.remove('text-white');
        icon.classList.add('border-gray-300');
        icon.classList.remove('border-[#46B77B]', 'bg-[#46B77B]');
        iconInner.classList.add('text-gray-500', 'fa-plus');
        iconInner.classList.remove('text-white', 'fa-times', 'rotate-180', 'rotate-90');
        text.classList.add('text-gray-500');
        text.classList.remove('text-gray-400');
    }
}

document.addEventListener('DOMContentLoaded', function () {

    const modal = document.getElementById('galleryModal');
    const panel = document.getElementById('galleryPanel');
    const openBtn = document.getElementById('galleryOpen');
    const closeBtn = document.getElementById('galleryClose');

    const grid = document.getElementById('galleryGrid');
    const prev = document.getElementById('galleryPrev');
    const next = document.getElementById('galleryNext');
    const counter = document.getElementById('galleryCount');

    if (!modal || !grid) return;

    const images = [
        { src: "images/offset-9.png", label: "Ironone 150mg Capsules" },
        { src: "images/offset-10.png", label: "RB Real Beauty Rice Beauty Cream" },
        { src: "images/offset-11.png", label: "Parley Gold Gleam Beauty Cream" },
        { src: "images/offset-12.png", label: "Parley No Marks Cream" },
        { src: "images/offset-13.png", label: "Poster PrintingHappy Mums Diaper Care Cream 150ml" },
        { src: "images/offset-14.png", label: "Vince His Only Beard Color Dark Brown" },
        { src: "images/offset-15.png", label: "Nisa Hair Removal Cream Lemon" },
        { src: "images/offset-16.png", label: "Nisa Hair Removal Cream Lemon" },
        { src: "images/offset-17.png", label: "Nisa Hair Removal Cream Cucumber" },
        { src: "images/offset-18.png", label: "Belini Hair Color 10 Golden Blonde" },
        { src: "images/offset-19.png", label: "Belini Hair Color 02 Dark Brown" },
        { src: "images/offset-20.png", label: "Seven Herbal Ubtan" },
        { src: "images/offset-21.png", label: "Parley Goldie Beauty Cream" },
        { src: "images/offset-22.png", label: "Marhaba Almond Oil 50ml" },
        { src: "images/offset-23.png", label: "Fervial Injection 200mg/10ml" },
        { src: "images/offset-24.png", label: "SunnyD STAT 200000 IU Softgel" },
        { src: "images/offset-25.png", label: "Parley Goldie Advanced Beauty Cream" },
        { src: "images/offset-26.png", label: "Petra 40mg Capsules 14s" },
        { src: "images/offset-27.png", label: "Tinostol D-1200 Sachets 10s" },
        { src: "images/offset-28.png", label: "Askorbin-C 1000mg Sachets 10s" },
        { src: "images/offset-29.png", label: "BGN Magnesium Bisglycinate Tablets 30s" },
        { src: "images/offset-30.png", label: "Golden Pearl 3D Vitamin-C & Hyaluronic Acid Skin Serum" },
        { src: "images/offset-31.png", label: "Popeo Drops 30ml" },
        { src: "images/offset-32.png", label: "Bioplus-C Tablets 30s" },
        { src: "images/offset-33.png", label: "Golden Pearl 24K Gold Skin Serum 30ml" },
        { src: "images/offset-34.png", label: "Qarshi Surfi Tablets 250s" },
        { src: "images/offset-35.png", label: "Qarshi Johar Joshanda Sachets 30s" },
        { src: "images/offset-36.png", label: "Qarshi Johar Joshanda Natural Herbal Tea Bags 30s" },
        { src: "images/offset-37.png", label: "Skintelligent Nova Glow Bright Radiance Cream 30ml" }
    ];

    const PER_PAGE = 12;
    let currentPage = 0;

    const totalPages = Math.ceil(images.length / PER_PAGE);

    document.getElementById('galleryTotal').textContent =
        `${images.length} Projects`;

    // Render gallery images
    function renderGallery() {

        grid.innerHTML = '';

        const start = currentPage * PER_PAGE;
        const currentImages = images.slice(start, start + PER_PAGE);

        currentImages.forEach((image, index) => {

            const imageNumber = start + index + 1;

            const card = document.createElement('div');

            card.className =
                'gallery-image-card group relative aspect-[4/3] overflow-hidden rounded-xl md:rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-zoom-in';

            card.dataset.index = start + index;

            const img = document.createElement('img');

            img.src = image.src;
            img.alt = `Offset Printing Project ${imageNumber}`;
            img.loading = 'lazy';

            img.className =
                'w-full h-full object-cover transition-transform duration-700 group-hover:scale-110';

            const label = document.createElement('div');

            label.className =
                'absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/70 to-transparent';

            const customLabel = image.label;

            label.innerHTML = `
    <span class="text-white text-[10px] sm:text-xs font-bold tracking-wide">
        ${customLabel}
    </span>
`;

            card.appendChild(img);
            card.appendChild(label);

            grid.appendChild(card);
        });

        counter.textContent =
            `Page ${currentPage + 1} of ${totalPages}`;

        prev.disabled = currentPage === 0;
        next.disabled = currentPage === totalPages - 1;
    }

    // FULL IMAGE LIGHTBOX
    const lightbox = document.getElementById('imageLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxNumber = document.getElementById('lightboxNumber');

    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImageIndex = 0;

    function showFullImage(index) {

        currentImageIndex = index;

        const imageNumber = index + 1;
        const selectedImage = images[index];

        lightboxImage.src = selectedImage.src;

        lightboxTitle.textContent = selectedImage.label;

        lightboxNumber.textContent =
            `Image ${imageNumber} of ${images.length}`;

        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
    }

    function closeFullImage() {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
    }

    function previousImage() {
        const index =
            (currentImageIndex - 1 + images.length) % images.length;

        showFullImage(index);
    }

    function nextImage() {
        const index =
            (currentImageIndex + 1) % images.length;

        showFullImage(index);
    }

    // Click on gallery card to open full image
    grid.addEventListener('click', function (event) {

        const card = event.target.closest('.gallery-image-card');

        if (!card) return;

        const index = Number(card.dataset.index);

        showFullImage(index);
    });

    lightboxClose.addEventListener('click', closeFullImage);
    lightboxPrev.addEventListener('click', previousImage);
    lightboxNext.addEventListener('click', nextImage);

    // Click outside image to close
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) {
            closeFullImage();
        }
    });

    // Keyboard controls
    document.addEventListener('keydown', function (event) {

        if (lightbox.classList.contains('hidden')) return;

        if (event.key === 'Escape') closeFullImage();
        if (event.key === 'ArrowLeft') previousImage();
        if (event.key === 'ArrowRight') nextImage();

    });

    // Open popup
    function openGallery() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        document.body.style.overflow = 'hidden';

        renderGallery();
    }

    // Close popup
    function closeGallery() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');

        document.body.style.overflow = '';
    }

    // Button events
    openBtn.addEventListener('click', openGallery);
    closeBtn.addEventListener('click', closeGallery);

    // Close when clicking outside gallery panel
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeGallery();
        }
    });

    // Prevent clicks inside panel from closing popup
    panel.addEventListener('click', function (event) {
        event.stopPropagation();
    });

    // Escape key closes popup
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeGallery();
        }
    });

    // Pagination
    prev.addEventListener('click', function () {
        if (currentPage > 0) {
            currentPage--;
            renderGallery();
        }
    });

    next.addEventListener('click', function () {
        if (currentPage < totalPages - 1) {
            currentPage++;
            renderGallery();
        }
    });

    // Initial gallery setup
    renderGallery();

});

(function () {
    const textEl = document.getElementById('overviewText');
    const fadeEl = document.getElementById('overviewFade');
    const btnEl = document.getElementById('overviewToggle');
    const btnText = document.getElementById('overviewToggleText');
    const btnIcon = document.getElementById('overviewToggleIcon');

    if (!textEl || !btnEl) return;

    const COLLAPSED = '9.5em'; // ~4-5 lines collapsed
    let expanded = false;

    // Set full height so the transition works smoothly
    function setFullHeight() {
        textEl.style.maxHeight = textEl.scrollHeight + 'px';
    }

    // Collapse back
    function collapse() {
        textEl.style.maxHeight = COLLAPSED;
        fadeEl.style.opacity = '1';
        btnText.textContent = 'Load More';
        btnIcon.style.transform = 'rotate(0deg)';
        expanded = false;
    }

    // Expand
    function expand() {
        textEl.style.maxHeight = textEl.scrollHeight + 'px';
        fadeEl.style.opacity = '0';
        btnText.textContent = 'Show Less';
        btnIcon.style.transform = 'rotate(180deg)';
        expanded = true;
    }

    btnEl.addEventListener('click', function () {
        expanded ? collapse() : expand();
    });

    // Recalculate height on resize (important for desktop ↔ laptop changes)
    window.addEventListener('resize', function () {
        if (expanded) {
            textEl.style.maxHeight = 'none';
            // force reflow so next line reads real scrollHeight
            void textEl.offsetHeight;
            setFullHeight();
        }
    });

    // Initial state
    collapse();
})();

/* ============================================================
   SERVICES SHOWCASE — Replay Scroll Animation
============================================================ */
document.addEventListener('DOMContentLoaded', function () {
    const section = document.getElementById('services-showcase');
    if (!section) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                section.classList.add('is-visible');
            } else {
                section.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    observer.observe(section);
});