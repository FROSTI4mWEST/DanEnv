// Mobile menu toggle
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Hide loader when page is loaded
        window.addEventListener('load', function() {
            const loader = document.getElementById('page-loader');
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        });

        // Counter animation
        function animateCounter(id, start, end, duration) {
            let obj = document.getElementById(id);
            let range = end - start;
            let current = start;
            let increment = end > start ? 1 : -1;
            let stepTime = Math.abs(Math.floor(duration / range));
            let timer = setInterval(function() {
                current += increment;
                if (id === 'counter3') {
                    obj.innerHTML = current.toFixed(1);
                } else {
                    obj.innerHTML = current;
                }
                if (current == end) {
                    clearInterval(timer);
                }
            }, stepTime);
        }

        // Run counters when in view
        function startCountersOnScroll() {
            const element = document.getElementById('stats');
            const position = element.getBoundingClientRect();
            
            if(position.top < window.innerHeight && position.bottom >= 0) {
                animateCounter('counter1', 0, 12, 2000);
                animateCounter('counter2', 0, 250, 2000);
                animateCounter('counter3', 50, 98.7, 2000);
                animateCounter('counter4', 0, 5000, 3000);
                window.removeEventListener('scroll', startCountersOnScroll);
            }
        }

        window.addEventListener('scroll', startCountersOnScroll);
        
        // Navbar scroll effect
        let lastScroll = 0;
        const navbar = document.querySelector('nav');
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll <= 100) {
                navbar.classList.remove('py-2');
                navbar.classList.add('py-4');
            } else if (currentScroll > lastScroll) {
                navbar.classList.add('py-2');
                navbar.classList.remove('py-4');
            } else {
                navbar.classList.remove('py-2');
                navbar.classList.add('py-4');
            }
            
            lastScroll = currentScroll;
        });