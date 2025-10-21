// Onload 
window.addEventListener('load', () => {
    document.documentElement.scrollTop = '0';
    document.body.scrollTop = '0';
    // Preloader
    const Onload = document.querySelector('.preloader');
    setTimeout(() => {
        Onload.classList.add('onload');
        StartsiteScript();
    }, 800);
});

function StartsiteScript() {
    // Sec nav bar
    window.addEventListener('scroll', function () {
        const sec_navbar = document.querySelector('.sec-navbar');
        if (document.body.scrollTop >= 200 || document.documentElement.scrollTop >= 200) {
            sec_navbar.classList.add('drop');
        } else {
            sec_navbar.classList.remove('drop');
        }
    });

    const activelink = document.querySelectorAll('.sec-navbar-items a');
    let scrollHandlerActive = true
    activelink.forEach(gg => {
        gg.addEventListener('click', function () {
            scrollHandlerActive = false;
            activelink.forEach(aa => {
                aa.classList.remove('active');
            });
            this.classList.add('active');
            setTimeout(() => {
                scrollHandlerActive = true;
            }, 1000);
        });
    });
    window.addEventListener('scroll', function () {
        if (!scrollHandlerActive) return;
        var scrollPos = document.documentElement.scrollTop + 250;
        document.querySelectorAll('section').forEach(function (currSection) {
            var sectionTop = currSection.offsetTop;
            var sectionHeight = currSection.offsetHeight;
            var sectionId = currSection.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                document.querySelectorAll('.sec-navbar-items a').forEach(function (link) {
                    link.classList.remove('active');
                });
                var activeLink = document.querySelector('.sec-navbar-items a[href="#' + sectionId + '"]');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    });
    // sec navbar end
    // Back to top start
    const back_to_top = document.getElementById('backtotop');
    window.addEventListener('scroll', function () {
        if (document.documentElement.scrollTop >= 500 || document.body.scrollTop >= 500) {
            back_to_top.classList.add('show');
        } else {
            back_to_top.classList.remove('show');
        }
    });
    back_to_top.addEventListener('click', function () {
        document.documentElement.scrollTop = 0;
    });

    //    Particles.js Configuration
    if ($('#particles-js').length) {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#64FFDA'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.3,
                    random: true
                },
                size: {
                    value: 3,
                    random: true
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#64FFDA',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }

    // Simple counter animation function
    function animateCounters() {
        const counters = document.querySelectorAll('.counter-number');

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2500; // 2.5 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 16);
        });
    }

    // Intersection Observer - MOVED AND FIXED
    const counterSection = document.querySelector('.about-counter');
    if (counterSection) {
        let hasAnimated = false; // Prevent multiple animations

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3 // Trigger when 30% visible (more reliable than 0.5)
        });

        observer.observe(counterSection);
    }
}