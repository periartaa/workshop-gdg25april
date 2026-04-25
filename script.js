document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.custom-cursor');
    const links = document.querySelectorAll('a, .brutal-btn, .hover-tilt, .project-card, .timeline-item');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    links.forEach(link => {
        link.addEventListener('mouseenter', () => cursor.classList.add('active'));
        link.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // Reveal Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after reveal
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });

    // Navbar Show/Hide on Scroll
    const nav = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    // Show nav initially after a tiny delay
    setTimeout(() => {
        nav.classList.add('visible');
    }, 500);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            if (window.scrollY < lastScrollY) {
                nav.classList.add('visible'); // Scrolling up
            } else {
                nav.classList.remove('visible'); // Scrolling down
            }
        } else {
            nav.classList.add('visible'); // Top of page
        }
        lastScrollY = window.scrollY;
    }, { passive: true });

    // Parallax Scrolling Effect
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax'));
            // Only apply parallax if element is roughly in viewport
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yOffset = (y - el.offsetTop) * speed;
                el.style.transform = `translateY(${yOffset}px)`;
            }
        });
    }, { passive: true });

    // Modal Logic
    const modal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    const modalTitle = document.getElementById('modalTitle');
    const modalTag = document.getElementById('modalTag');
    const modalBody = document.getElementById('modalBody');

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            const tag = card.querySelector('.tag').innerText;
            
            // Collect content except header
            let bodyHTML = '';
            Array.from(card.children).forEach(child => {
                if(!child.classList.contains('project-header')) {
                    bodyHTML += child.outerHTML;
                }
            });

            modalTitle.innerText = title;
            modalTag.innerText = tag;
            modalBody.innerHTML = bodyHTML;
            
            modal.classList.add('active');
        });
    });

    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('click', () => {
            const marker = item.querySelector('.time-marker').innerText;
            const content = item.querySelector('.time-content');
            const title = content.querySelector('h3').innerText;
            
            // Collect body HTML (everything except h3)
            let bodyHTML = '';
            Array.from(content.children).forEach(child => {
                if(child.tagName.toLowerCase() !== 'h3') {
                    bodyHTML += child.outerHTML;
                }
            });

            modalTitle.innerText = title;
            modalTag.innerText = marker;
            modalBody.innerHTML = bodyHTML;
            
            modal.classList.add('active');
        });
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
