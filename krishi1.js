document.addEventListener('DOMContentLoaded', function() {

    // 1. Initialize GSAP and ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // GSAP Defaults for better control
    gsap.defaults({
        ease: "power3.out",
        duration: 0.8
    });

    // 2. Initialize Swiper.js Hero Slider
    const swiper = new Swiper('.hero-slider', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // Pause autoplay on hover
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        on: {
            init: function() {
                animateHeroText(this.slides[this.activeIndex].querySelector('.hero-text'));
            },
            slideChangeTransitionStart: function() {
                // Reset animation on previous slide
                gsap.to(this.slides[this.previousIndex].querySelector('.hero-text'), {
                    opacity: 0,
                    y: 20,
                    duration: 0.3
                });
            },
            slideChangeTransitionEnd: function() {
                // Animate text on new slide
                animateHeroText(this.slides[this.activeIndex].querySelector('.hero-text'));
            }
        }
    });

    function animateHeroText(element) {
        gsap.fromTo(element.children, {
            opacity: 0,
            y: 30
        }, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power4.out"
        });
    }

    // 3. General Scroll-Triggered Animations
    // Function to set up animation for elements with data-animate attributes
    function setupScrollAnimation(selector, animationProps, triggerConfig = {}) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, i) => {
            const delay = parseFloat(el.dataset.delay) || 0;
            gsap.fromTo(el, {
                ...animationProps,
                opacity: 0
            }, {
                ...animationProps, // Preserve animation properties like x, y, scale
                opacity: 1,
                delay: delay,
                scrollTrigger: {
                    trigger: el,
                    start: triggerConfig.start || "top 85%",
                    end: triggerConfig.end || "bottom top",
                    toggleActions: "play none none none",
                    // markers: true, // Uncomment for debugging scroll trigger
                }
            });
        });
    }

    setupScrollAnimation('[data-animate="fade-in-up"]', { y: 0 });
    setupScrollAnimation('[data-animate="fade-in-left"]', { x: 0 });
    setupScrollAnimation('[data-animate="fade-in-right"]', { x: 0 });
    setupScrollAnimation('[data-animate="scale-in"]', { scale: 1 });


    // 4. Animate number counters in statistics section
    /*const statNumbers = gsap.utils.toArray('.stat-number');
    statNumbers.forEach(number => {
        const target = parseInt(number.dataset.target,10);
        gsap.from(number, {
            textContent: 0,
            duration: 2,
            ease: "power1.inOut",
            snap: {
                textContent: 1
            },
            scrollTrigger: {
                trigger: number,
                start: "top 80%",
                toggleActions: "play none none none",
            },
            onUpdate: function() {
                number.textContent = Math.ceil(this.targets()[0].textContent).toLocaleString();
            },
            onComplete: function() {
                number.textContent = target.toLocaleString();
            }
        });
    });*/
  const counters = document.querySelectorAll('.stat-number');

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    let current = +counter.innerText;
    const increment = target / 200; // change 200 for speed control

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCount, 20); // 20ms = smooth animation
    } else {
      counter.innerText = target; // make sure it stops exactly
    }
  };

  updateCount();
});


    // 5. Interactive 5-Card Section
    const cards = document.querySelectorAll('.product-card');
    const cardsContainer = document.querySelector('.cards-container');

    // Initial positioning using GSAP for animation control
    gsap.set(cards[0], { x: -450, scale: 0.75, zIndex: 10, y: 0 });
    gsap.set(cards[1], { x: -220, scale: 0.85, zIndex: 20, y: 20 });
    gsap.set(cards[2], { x: 0, scale: 1, zIndex: 30, y: 0 });
    gsap.set(cards[3], { x: 220, scale: 0.85, zIndex: 20, y: 20 });
    gsap.set(cards[4], { x: 450, scale: 0.75, zIndex: 10, y: 0 });


    cards.forEach((card, index) => {
        card.originalZIndex = gsap.getProperty(card, 'zIndex'); // Store original z-index
        card.originalX = gsap.getProperty(card, 'x'); // Store original x position
        card.originalY = gsap.getProperty(card, 'y'); // Store original y position
        card.originalScale = gsap.getProperty(card, 'scale'); // Store original scale

        card.addEventListener('mouseenter', () => {
            if (window.innerWidth <= 992) return; // Disable on smaller screens with grid layout

            // Reset all cards first
            cards.forEach(c => {
                if (c !== card) {
                    gsap.to(c, {
                        x: c.originalX,
                        y: c.originalY,
                        scale: c.originalScale,
                        zIndex: c.originalZIndex,
                        duration: 0.4,
                        ease: "power2.out"
                    });
                    c.classList.remove('hovered');
                }
            });

            // Animate hovered card
            gsap.to(card, {
                scale: 1.1,
                y: -20,
                zIndex: 1000,
                duration: 0.4,
                ease: "power2.out",
                overwrite: "auto"
            });
            card.classList.add('hovered');

            // Adjust non-hovered cards (simplified, could be more complex based on index)
            // This is a basic repositioning for remaining cards
            gsap.to(Array.from(cards).filter(c => c !== card), {
                x: (i, target) => {
                    const targetIndex = parseInt(target.dataset.index);
                    const hoverIndex = parseInt(card.dataset.index);
                    if (targetIndex < hoverIndex) {
                        return target.originalX - 50; // Push left cards further left
                    } else if (targetIndex > hoverIndex) {
                        return target.originalX + 50; // Push right cards further right
                    }
                    return target.originalX;
                },
                duration: 0.4,
                ease: "power2.out"
            });
        });

        cardsContainer.addEventListener('mouseleave', () => {
            if (window.innerWidth <= 992) return;

            cards.forEach(c => {
                gsap.to(c, {
                    x: c.originalX,
                    y: c.originalY,
                    scale: c.originalScale,
                    zIndex: c.originalZIndex,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: "auto"
                });
                c.classList.remove('hovered');
            });
        });
    });


    // 6. Interactive Bangladesh Map
    const dhakaRegion = document.getElementById('dhaka-region');
    if (dhakaRegion) {
        dhakaRegion.addEventListener('click', function() {
            alert('Dhaka Branch: Your central hub for AgriFuture in Bangladesh!');
        });
    }

});
gsap.to 