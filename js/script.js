const scrollTopButton = document.getElementById('scroll-top');
const revealElements = document.querySelectorAll('.reveal');
const contactForm = document.querySelector('[data-contact-form]');
const videoTrigger = document.querySelector('[data-video-trigger]');
const videoPoster = document.querySelector('[data-video-poster]');
const videoPlayer = document.querySelector('[data-video-player]');
const navbarToggle = document.querySelector('.navbar__toggle');
const navbarLinks = document.querySelector('.navbar__links');

// Carousel functionality
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const slides = carousel.querySelectorAll('.carousel__slide');
  const indicatorsContainer = carousel.querySelector('[data-carousel-indicators]');
  const prevButton = carousel.querySelector('.carousel__button--prev');
  const nextButton = carousel.querySelector('.carousel__button--next');
  
  let currentSlide = 0;
  let autoPlayInterval;

  // Create indicators
  slides.forEach((_, index) => {
    const indicator = document.createElement('button');
    indicator.type = 'button';
    indicator.className = 'carousel__indicator';
    if (index === 0) indicator.classList.add('carousel__indicator--active');
    indicator.setAttribute('aria-label', `Ir a la imagen ${index + 1}`);
    indicator.addEventListener('click', () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
  });

  const indicators = carousel.querySelectorAll('.carousel__indicator');

  function updateSlide() {
    slides.forEach((slide, index) => {
      slide.classList.toggle('carousel__slide--active', index === currentSlide);
    });
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('carousel__indicator--active', index === currentSlide);
    });
  }

  function goToSlide(n) {
    currentSlide = (n + slides.length) % slides.length;
    updateSlide();
    resetAutoPlay();
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  prevButton.addEventListener('click', prevSlide);
  nextButton.addEventListener('click', nextSlide);

  // Pause autoplay on hover
  carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
  carousel.addEventListener('mouseleave', startAutoPlay);

  startAutoPlay();
}

window.addEventListener('scroll', () => {
  if (scrollTopButton) {
    scrollTopButton.classList.toggle('visible', window.scrollY > 320);
  }
});

if (scrollTopButton) {
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name')?.toString().trim() || '';
    const whatsapp = formData.get('whatsapp')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim() || '';
    const plan = formData.get('plan')?.toString().trim() || 'Plan personalizado';

    if (!name || !whatsapp || !email) {
      contactForm.reportValidity();
      return;
    }

    const whatsappPattern = /^\+?[0-9\s()-]{7,15}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!whatsappPattern.test(whatsapp)) {
      contactForm.querySelector('input[name="whatsapp"]').setCustomValidity('Ingresa un número de WhatsApp válido.');
      contactForm.querySelector('input[name="whatsapp"]').reportValidity();
      return;
    }

    if (!emailPattern.test(email)) {
      contactForm.querySelector('input[name="email"]').setCustomValidity('Ingresa un correo válido.');
      contactForm.querySelector('input[name="email"]').reportValidity();
      return;
    }

    const message = `Hola, soy ${name}. Estoy interesado en el ${plan}. Mi WhatsApp es ${whatsapp} y mi correo es ${email}.`;
    const encodedMessage = encodeURIComponent(message);

    window.open(`https://wa.me/573016453470?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
  });
}

if (videoTrigger && videoPoster && videoPlayer) {
  const startVideo = async () => {
    videoPoster.classList.add('is-hidden');
    videoPlayer.classList.add('is-active');
    videoPlayer.muted = true;
    videoPlayer.autoplay = true;
    videoPlayer.load();

    try {
      await videoPlayer.play();
    } catch (error) {
      videoPlayer.muted = true;
      await videoPlayer.play();
    }
  };

  videoTrigger.addEventListener('click', () => {
    startVideo();
  });

  window.addEventListener('load', () => {
    startVideo();
  });
}

if (navbarToggle && navbarLinks) {
  navbarToggle.addEventListener('click', () => {
    const isExpanded = navbarToggle.getAttribute('aria-expanded') === 'true';
    navbarToggle.setAttribute('aria-expanded', String(!isExpanded));
    navbarLinks.classList.toggle('is-open');
    navbarToggle.setAttribute('aria-label', isExpanded ? 'Abrir menú' : 'Cerrar menú');
  });

  navbarLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navbarLinks.classList.remove('is-open');
      navbarToggle.setAttribute('aria-expanded', 'false');
      navbarToggle.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

if (revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => observer.observe(element));
}
