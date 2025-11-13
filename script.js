document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    const progressBar = document.querySelector('.progress');
    const muteBtn = document.getElementById('muteBtn');
    let currentSlide = 0;
    let slideInterval;
    let progressInterval;
    let isMuted = true;

    // Initialize all videos to play automatically (muted)
    function initializeVideos() {
        const videos = document.querySelectorAll('video');
        videos.forEach(video => {
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            
            video.addEventListener('loadeddata', function() {
                video.play().catch(e => {
                    console.log('Video autoplay prevented:', e);
                });
            });
            
            // Fallback for browsers that block autoplay
            video.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
            });
        });
    }

    // Function to go to specific slide
    function goToSlide(index) {
        // Remove active class from current slide and indicator
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        // Pause video if current slide has one
        const currentVideo = slides[currentSlide].querySelector('video');
        if (currentVideo) {
            currentVideo.pause();
        }
        
        // Update current slide
        currentSlide = index;
        
        // Add active class to new slide and indicator
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
        
        // Reset and start progress bar
        resetProgressBar();
        startProgressBar();
        
        // Play video if new slide has one
        const newVideo = slides[currentSlide].querySelector('video');
        if (newVideo) {
            newVideo.currentTime = 0;
            newVideo.play().catch(e => {
                console.log('Video play prevented:', e);
            });
        }
        
        // Trigger text animations
        triggerTextAnimations();
    }

    // Next slide function
    function nextSlide() {
        let nextIndex = currentSlide + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        goToSlide(nextIndex);
    }

    // Previous slide function
    function prevSlide() {
        let prevIndex = currentSlide - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        goToSlide(prevIndex);
    }

    // Progress bar functions
    function startProgressBar() {
        let width = 0;
        clearInterval(progressInterval);
        
        progressInterval = setInterval(() => {
            if (width >= 100) {
                clearInterval(progressInterval);
                nextSlide();
            } else {
                width += 0.5; // Adjust speed here
                progressBar.style.width = width + '%';
            }
        }, 100);
    }

    function resetProgressBar() {
        clearInterval(progressInterval);
        progressBar.style.width = '0%';
    }

    // Text animation trigger
    function triggerTextAnimations() {
        const activeSlide = slides[currentSlide];
        const title = activeSlide.querySelector('.slide-title');
        const subtitle = activeSlide.querySelector('.slide-subtitle');
        
        // Reset animations
        title.style.animation = 'none';
        subtitle.style.animation = 'none';
        
        // Trigger reflow
        void title.offsetWidth;
        void subtitle.offsetWidth;
        
        // Re-add animations based on classes
        if (title.classList.contains('animate-text')) {
            title.style.animation = 'textReveal 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both';
        }
        
        if (subtitle.classList.contains('animate-subtitle')) {
            subtitle.style.animation = 'subtitleSlide 1.2s 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both';
        }
    }

    // Audio control
    function toggleAudio() {
        const videos = document.querySelectorAll('video');
        isMuted = !isMuted;
        
        videos.forEach(video => {
            video.muted = isMuted;
        });
        
        muteBtn.innerHTML = isMuted ? '<i class="fas fa-volume-mute"></i>' : '<i class="fas fa-volume-up"></i>';
        muteBtn.style.background = isMuted ? 'rgba(0, 0, 0, 0.6)' : 'var(--gold)';
        muteBtn.style.color = isMuted ? 'white' : 'var(--primary)';
    }

    // Event listeners
    prevButton.addEventListener('click', function() {
        resetProgressBar();
        prevSlide();
    });

    nextButton.addEventListener('click', function() {
        resetProgressBar();
        nextSlide();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            resetProgressBar();
            goToSlide(index);
        });
    });

    muteBtn.addEventListener('click', toggleAudio);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            resetProgressBar();
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            resetProgressBar();
            nextSlide();
        } else if (e.key === ' ') {
            e.preventDefault();
            toggleAudio();
        }
    });

    // Auto-advance slides
    function startSlideShow() {
        resetProgressBar();
        startProgressBar();
    }

    function stopSlideShow() {
        clearInterval(progressInterval);
    }

    // Initialize
    function init() {
        initializeVideos();
        startSlideShow();
        triggerTextAnimations();
        
        // Pause on hover
        const slideshow = document.querySelector('.main-slideshow');
        slideshow.addEventListener('mouseenter', stopSlideShow);
        slideshow.addEventListener('mouseleave', startSlideShow);
        
        // Preload images for smoother transitions
        preloadImages();
    }

    // Preload images
    function preloadImages() {
        const images = [
            'welcome.jpg',
            'slide2.jpg', 
            'image.jpg',
            'thank_you.png'
        ];
        
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // Start the show!
    init();
});