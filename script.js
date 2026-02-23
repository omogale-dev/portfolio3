// script.js - OmniiTech Portfolio - COMPLETE SMOOTH EFFECTS
class OmniiTechPortfolio {
    constructor() {
        this.isDark = true;
        this.particles = [];
        this.mouseX = 50;
        this.mouseY = 50;
        this.init();
    }

    init() {
        this.setupThemeToggle();
        this.createParticles();
        this.setupSmoothGradient();
        this.animateOnScroll();
        this.setupForm();
        this.setupMouseMovement();
        this.setupKeyboardMovement();
        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    setupSmoothGradient() {
        const updateGradient = () => {
            const scrolled = window.pageYOffset / window.innerHeight;
            document.body.style.backgroundPosition = 
                `${50 + scrolled * 20}% ${50 + scrolled * 10}%`;
        };
        window.addEventListener('scroll', updateGradient);
        updateGradient();
    }

    setupMouseMovement() {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            
            this.mouseX = this.lerp(this.mouseX, x, 0.08);
            this.mouseY = this.lerp(this.mouseY, y, 0.08);
            
            document.body.style.setProperty('--mouse-x', `${this.mouseX}%`);
            document.body.style.setProperty('--mouse-y', `${this.mouseY}%`);
            document.body.classList.add('mouse-move');
        });
    }

    setupKeyboardMovement() {
        const directions = [
            { x: 20, y: 20 }, { x: 80, y: 20 },
            { x: 20, y: 50 }, { x: 80, y: 50 },
            { x: 50, y: 80 }
        ];
        let directionIndex = 0;

        const keyListener = (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
                directionIndex = (directionIndex - 1 + directions.length) % directions.length;
            } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
                directionIndex = (directionIndex + 1) % directions.length;
            } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
                this.mouseY = Math.max(10, this.mouseY - 10);
            } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
                this.mouseY = Math.min(90, this.mouseY + 10);
            }
            
            const dir = directions[directionIndex];
            this.mouseX = this.lerp(this.mouseX, dir.x, 0.15);
            this.mouseY = this.lerp(this.mouseY, dir.y, 0.15);
            
            document.body.style.setProperty('--mouse-x', `${this.mouseX}%`);
            document.body.style.setProperty('--mouse-y', `${this.mouseY}%`);
            document.body.classList.add('mouse-move');
        };

        document.addEventListener('keydown', keyListener);
    }

    lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    setupThemeToggle() {
        const toggle = document.getElementById('theme-toggle');
        toggle.addEventListener('click', () => {
            this.isDark = !this.isDark;
            document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
            toggle.textContent = this.isDark ? '☀️' : '🌙';
        });
    }

    createParticles() {
        const canvas = document.getElementById('particles');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        for (let i = 0; i < 60; i++) {
            this.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 1,
                glow: Math.random() * 0.4 + 0.6
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            this.particles.forEach(p => {
                ctx.save();
                ctx.globalAlpha = p.glow;
                ctx.shadowColor = '#ff9500';
                ctx.shadowBlur = 15;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = '#ff9500';
                ctx.fill();
                ctx.restore();

                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            });
            requestAnimationFrame(animate);
        };
        animate();
    }

    handleResize() {
        const canvas = document.getElementById('particles');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.project-card, .service-card, .price-card, .step, .trust-item').forEach(el => {
            observer.observe(el);
        });
    }

    setupForm() {
        const form = document.querySelector('.contact-form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you! Your message has been sent. We\'ll get back to you within 24 hours.');
                form.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 2000);
        });
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const speed = scrolled * -0.3;
            hero.style.transform = `translateY(${speed}px)`;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => new OmniiTechPortfolio());
