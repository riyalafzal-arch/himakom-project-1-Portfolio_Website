/* ========================================
   AFZAL PORTFOLIO - SCRIPT.JS
   JavaScript for interactivity
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    /* ========================================
       NAVBAR SCROLL EFFECT
       ======================================== */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    
    /* ========================================
       HAMBURGER MENU TOGGLE
       ======================================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    
    /* ========================================
       SMOOTH SCROLLING FOR ANCHOR LINKS
       ======================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    
    /* ========================================
       FADE-IN ANIMATION ON SCROLL
       Including Skill Progress Animation
       ======================================== */
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    // Skill Progress Animation
    const skillObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Check if this is a skill card and animate progress bar
                const progressFill = entry.target.querySelector('.skill-progress-fill');
                if (progressFill) {
                    const targetWidth = progressFill.getAttribute('data-width');
                    setTimeout(() => {
                        progressFill.style.width = targetWidth + '%';
                    }, 300);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        skillObserver.observe(element);
    });
    
    
    /* ========================================
       ACTIVE LINK HIGHLIGHT ON SCROLL
       ======================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });
    
    
    /* ========================================
       HERO BUTTON ANIMATION
       ======================================== */
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    
    heroButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    
    /* ========================================
       PROJECT CARDS HOVER EFFECT
       ======================================== */
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    
    /* ========================================
       SOCIAL LINKS ANIMATION
       ======================================== */
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    
    /* ========================================
       LOADING ANIMATION (Page Load)
       ======================================== */
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
    
    // Set initial opacity for fade-in effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    
    /* ========================================
       CERTIFICATE MODAL FUNCTIONALITY - DITAMBAHKAN
       ======================================== */
    const modal = document.getElementById('certificateModal');
    const modalImg = document.getElementById('modalCertificateImage');
    const closeBtn = document.querySelector('.modal-close');
    const viewButtons = document.querySelectorAll('.view-certificate-btn');
    
    // Open modal when clicking "View Certificate" button
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const certificateSrc = this.getAttribute('data-certificate');
            modalImg.src = certificateSrc;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });
    
    // Close modal when clicking close button
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
    });
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    
    /* ========================================
       IMAGE MODAL (UNTUK PENUGASAN 3) - DITAMBAHKAN
       ======================================== */
    const viewImageButtons = document.querySelectorAll('.view-image-btn');
    
    // Open modal when clicking "View Image" button (Penugasan 3)
    viewImageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image');
            modalImg.src = imageSrc;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    
    /* ========================================
       VIDEO MODAL (UNTUK PENUGASAN 4) - DITAMBAHKAN
       ======================================== */
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('modalVideoPlayer');
    const videoCloseBtn = document.querySelector('.modal-video-close');
    const viewVideoButtons = document.querySelectorAll('.view-video-btn');
    
    // Open video modal when clicking "Lihat Video" button (Penugasan 4)
    viewVideoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const videoSrc = this.getAttribute('data-video');
            videoPlayer.src = videoSrc;
            videoModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal when clicking close button
    if (videoCloseBtn) {
        videoCloseBtn.addEventListener('click', function() {
            videoModal.style.display = 'none';
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside the video
    videoModal.addEventListener('click', function(e) {
        if (e.target === videoModal) {
            videoModal.style.display = 'none';
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal.style.display === 'block') {
            videoModal.style.display = 'none';
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
            document.body.style.overflow = 'auto';
        }
    });
    
});
