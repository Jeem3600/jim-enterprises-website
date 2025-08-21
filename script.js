document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Testimonial slider
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        
        testimonialCards[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    testimonialDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            showTestimonial(index);
        });
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);

    // Animated counters
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.about-stats');
    let counted = false;
    
    function startCounting() {
        if (counted) return;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
        
        counted = true;
    }
    
    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounting();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);

    // Enhanced Form Handling
    function initForms() {
        // Contact form handling
        const contactForm = document.getElementById('contactForm');
        const formStatus = document.getElementById('form-status');
        
        if (contactForm && formStatus) {
            contactForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                const formData = new FormData(this);
                
                // Show loading state
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                formStatus.style.display = 'none';
                
                try {
                    const response = await fetch(this.action, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });
                    
                    if (response.ok) {
                        // Success
                        formStatus.style.display = 'block';
                        formStatus.innerHTML = '✅ Thank you! Your message has been sent successfully.';
                        formStatus.style.background = 'rgba(40, 167, 69, 0.1)';
                        formStatus.style.color = '#28a745';
                        this.reset();
                    } else {
                        throw new Error('Form submission failed');
                    }
                } catch (error) {
                    // Error
                    formStatus.style.display = 'block';
                    formStatus.innerHTML = '❌ Sorry, there was an error sending your message. Please try again or email us directly.';
                    formStatus.style.background = 'rgba(220, 53, 69, 0.1)';
                    formStatus.style.color = '#dc3545';
                } finally {
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Hide status message after 5 seconds
                    setTimeout(() => {
                        formStatus.style.display = 'none';
                    }, 5000);
                }
            });
        }
        
        // Newsletter form handling
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            const newsletterStatus = newsletterForm.querySelector('.newsletter-status');
            
            newsletterForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalHtml = submitBtn.innerHTML;
                const formData = new FormData(this);
                
                // Show loading state
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                if (newsletterStatus) newsletterStatus.style.display = 'none';
                
                try {
                    const response = await fetch(this.action, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });
                    
                    if (response.ok) {
                        // Success
                        if (newsletterStatus) {
                            newsletterStatus.textContent = '✅ Thank you for subscribing!';
                            newsletterStatus.style.color = '#28a745';
                        }
                        this.reset();
                    } else {
                        throw new Error('Subscription failed');
                    }
                } catch (error) {
                    // Error
                    if (newsletterStatus) {
                        newsletterStatus.textContent = '❌ Subscription failed. Please try again.';
                        newsletterStatus.style.color = '#dc3545';
                    }
                } finally {
                    // Reset button
                    submitBtn.innerHTML = originalHtml;
                    if (newsletterStatus) newsletterStatus.style.display = 'block';
                    
                    // Hide status message after 5 seconds
                    setTimeout(() => {
                        if (newsletterStatus) newsletterStatus.style.display = 'none';
                    }, 5000);
                }
            });
        }
    }

    // Initialize forms
    initForms();
        // CMS Content Loading
    async function loadContent() {
        try {
            // Load news articles
            const newsResponse = await fetch('/content/news/index.json');
            if (newsResponse.ok) {
                const newsArticles = await newsResponse.json();
                displayNewsArticles(newsArticles);
            }
            
            // You can add similar loaders for projects and testimonials
        } catch (error) {
            console.log('Error loading content:', error);
        }
    }

    function displayNewsArticles(articles) {
        const newsContainer = document.getElementById('news-container');
        if (!newsContainer || !articles) return;
        
        newsContainer.innerHTML = articles.slice(0, 3).map(article => `
            <article class="news-card">
                <div class="news-date">${new Date(article.date).toLocaleDateString()}</div>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <a href="#" class="news-link">Read More <i class="fas fa-arrow-right"></i></a>
            </article>
        `).join('');
    }

    // Load content when page is ready
    loadContent();
        // Decap CMS Content Loader
    async function loadDecapContent() {
        try {
            // Load news articles
            const newsResponse = await fetch('/content/news/index.json');
            if (newsResponse.ok) {
                const newsArticles = await newsResponse.json();
                displayNewsArticles(newsArticles);
            } else {
                showContentError();
            }
            
        } catch (error) {
            console.log('Error loading content:', error);
            showContentError();
        }
    }

    function displayNewsArticles(articles) {
        const newsContainer = document.getElementById('news-container');
        if (!newsContainer) return;
        
        if (!articles || articles.length === 0) {
            newsContainer.innerHTML = `
                <div class="no-content">
                    <i class="fas fa-newspaper"></i>
                    <h3>No News Articles Yet</h3>
                    <p>Check back later for updates or add articles in the CMS.</p>
                    <a href="/admin/#/collections/news" class="btn">Add First Article</a>
                </div>
            `;
            return;
        }
        
        newsContainer.innerHTML = articles.slice(0, 3).map(article => `
            <article class="news-card">
                <div class="news-date">${new Date(article.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                })}</div>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <a href="#news" class="news-link">Read More <i class="fas fa-arrow-right"></i></a>
            </article>
        `).join('');
    }

    function showContentError() {
        const newsContainer = document.getElementById('news-container');
        if (newsContainer) {
            newsContainer.innerHTML = `
                <div class="content-error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Content Unavailable</h3>
                    <p>Unable to load news articles. Please check your connection.</p>
                    <a href="/content/news/index.json" target="_blank" class="btn">Check JSON File</a>
                </div>
            `;
        }
    }

    // Load content when page is ready
    loadDecapContent();
});