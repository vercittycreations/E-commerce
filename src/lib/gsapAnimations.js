"use client";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ============================================
// NAVBAR ANIMATIONS
// ============================================

export const animateNavbar = (element) => {
  if (!element) return;
  
  gsap.fromTo(
    element,
    { y: -100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
    }
  );
};

// ============================================
// HERO ANIMATIONS
// ============================================

export const animateHero = (element) => {
  if (!element) return;

  const title = element.querySelector('.hero-title');
  const subtitle = element.querySelector('.hero-subtitle');
  const cta = element.querySelector('.hero-cta');
  const image = element.querySelector('.hero-image');

  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  timeline
    .fromTo(title, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
    .fromTo(subtitle, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
    .fromTo(cta, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
    .fromTo(image, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8 }, '-=0.6');
};

// ============================================
// PRODUCT CARD ANIMATIONS
// ============================================

export const animateProductCard = (element) => {
  if (!element) return;

  element.addEventListener('mouseenter', () => {
    gsap.to(element, {
      y: -8,
      scale: 1.02,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      duration: 0.3,
      ease: 'power2.out',
    });

    const image = element.querySelector('.product-image');
    if (image) {
      gsap.to(image, {
        scale: 1.1,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      y: 0,
      scale: 1,
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      duration: 0.3,
      ease: 'power2.out',
    });

    const image = element.querySelector('.product-image');
    if (image) {
      gsap.to(image, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  });
};

export const animateProductGrid = (elements) => {
  if (!elements || elements.length === 0) return;

  gsap.fromTo(
    elements,
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
    }
  );
};

// ============================================
// CART DRAWER ANIMATIONS
// ============================================

export const openCartDrawer = (drawerElement, overlayElement) => {
  if (!drawerElement || !overlayElement) return;

  const timeline = gsap.timeline();

  timeline
    .set([drawerElement, overlayElement], { display: 'block' })
    .fromTo(overlayElement, { opacity: 0 }, { opacity: 1, duration: 0.3 })
    .fromTo(
      drawerElement,
      { x: '100%' },
      { x: '0%', duration: 0.4, ease: 'power3.out' },
      '-=0.2'
    );

  return timeline;
};

export const closeCartDrawer = (drawerElement, overlayElement) => {
  if (!drawerElement || !overlayElement) return;

  const timeline = gsap.timeline({
    onComplete: () => {
      gsap.set([drawerElement, overlayElement], { display: 'none' });
    },
  });

  timeline
    .to(drawerElement, { x: '100%', duration: 0.3, ease: 'power3.in' })
    .to(overlayElement, { opacity: 0, duration: 0.2 }, '-=0.1');

  return timeline;
};

// ============================================
// PAGE TRANSITIONS
// ============================================

export const fadeInPage = (element) => {
  if (!element) return;

  gsap.fromTo(
    element,
    { opacity: 0 },
    { opacity: 1, duration: 0.5, ease: 'power2.out' }
  );
};

export const fadeOutPage = (element) => {
  if (!element) return;

  return gsap.to(element, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
  });
};

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

export const scrollRevealElements = (selector, options = {}) => {
  if (typeof window === 'undefined') return;

  const elements = document.querySelectorAll(selector);
  if (elements.length === 0) return;

  elements.forEach((element) => {
    gsap.fromTo(
      element,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: options.duration || 0.8,
        ease: options.ease || 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: options.start || 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
};

// ============================================
// BUTTON ANIMATIONS
// ============================================

export const animateButton = (button) => {
  if (!button) return;

  button.addEventListener('click', () => {
    gsap.to(button, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut',
    });
  });
};

// ============================================
// ADD TO CART ANIMATION
// ============================================

export const animateAddToCart = (productElement, cartIcon) => {
  if (!productElement || !cartIcon) return;

  const productImage = productElement.querySelector('img');
  if (!productImage) return;

  // Clone the product image
  const clone = productImage.cloneNode(true);
  clone.style.position = 'fixed';
  clone.style.zIndex = '9999';
  clone.style.width = '80px';
  clone.style.height = '80px';
  clone.style.objectFit = 'cover';
  clone.style.borderRadius = '8px';
  
  const rect = productImage.getBoundingClientRect();
  clone.style.top = `${rect.top}px`;
  clone.style.left = `${rect.left}px`;
  
  document.body.appendChild(clone);

  const cartRect = cartIcon.getBoundingClientRect();

  gsap.to(clone, {
    top: cartRect.top,
    left: cartRect.left,
    width: 40,
    height: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.in',
    onComplete: () => {
      clone.remove();
      // Cart icon bounce
      gsap.to(cartIcon, {
        scale: 1.2,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
      });
    },
  });
};

// ============================================
// MODAL ANIMATIONS
// ============================================

export const openModal = (modalElement, overlayElement) => {
  if (!modalElement || !overlayElement) return;

  const timeline = gsap.timeline();

  timeline
    .set([modalElement, overlayElement], { display: 'flex' })
    .fromTo(overlayElement, { opacity: 0 }, { opacity: 1, duration: 0.3 })
    .fromTo(
      modalElement,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' },
      '-=0.1'
    );

  return timeline;
};

export const closeModal = (modalElement, overlayElement) => {
  if (!modalElement || !overlayElement) return;

  const timeline = gsap.timeline({
    onComplete: () => {
      gsap.set([modalElement, overlayElement], { display: 'none' });
    },
  });

  timeline
    .to(modalElement, { scale: 0.9, opacity: 0, duration: 0.2, ease: 'power2.in' })
    .to(overlayElement, { opacity: 0, duration: 0.2 }, '-=0.1');

  return timeline;
};

// ============================================
// LOADING ANIMATIONS
// ============================================

export const animateLoading = (element) => {
  if (!element) return;

  return gsap.to(element, {
    rotation: 360,
    duration: 1,
    repeat: -1,
    ease: 'linear',
  });
};

// ============================================
// CATEGORY SCROLL ANIMATION
// ============================================

export const animateCategoryScroll = (container) => {
  if (!container) return;

  const items = container.querySelectorAll('.category-item');
  if (items.length === 0) return;

  gsap.fromTo(
    items,
    { x: -30, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
    }
  );
};


