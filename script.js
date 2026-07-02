/**
 * ==========================================================================
 * CI/CD DEVOPS HIGH-FIDELITY CORE INTERACTIVITY INTERACTION SCRIPT
 * File: script.js
 * Author: AI Studio Build
 * Features: Dark Mode Toggle, Smooth Scrolling, Scroll Animation,
 *           Back to Top Button, Animated Counters, Button Navigation.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive system modules
  initDarkMode();
  initSmoothScrolling();
  initScrollAnimations();
  initBackToTop();
  initAnimatedCounters();
  initButtonNavigation();
  initMobileMenu();
});

/* ==========================================================================
   1. DARK MODE SYSTEM TOGGLE
   ========================================================================== */
function initDarkMode() {
  const toggleBtn = document.getElementById('dark-mode-toggle');
  if (!toggleBtn) return;

  // Check user preferences or previous storage values
  const cachedTheme = localStorage.getItem('devops-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Default theme setting (Default to Dark for DevOps theme, override to light only if explicitly set)
  if (cachedTheme === 'light') {
    document.documentElement.classList.add('light-theme');
    document.documentElement.classList.add('light-mode');
    updateThemeToggleUI('light');
  } else {
    document.documentElement.classList.remove('light-theme');
    document.documentElement.classList.remove('light-mode');
    updateThemeToggleUI('dark');
  }

  // Handle theme switch events
  toggleBtn.addEventListener('click', () => {
    const isLightNow = document.documentElement.classList.contains('light-theme');
    if (isLightNow) {
      document.documentElement.classList.remove('light-theme');
      document.documentElement.classList.remove('light-mode');
      localStorage.setItem('devops-theme', 'dark');
      updateThemeToggleUI('dark');
    } else {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.add('light-mode');
      localStorage.setItem('devops-theme', 'light');
      updateThemeToggleUI('light');
    }
  });

  function updateThemeToggleUI(theme) {
    const icon = toggleBtn.querySelector('svg');
    const textSpan = toggleBtn.querySelector('.theme-toggle-text');
    
    if (theme === 'light') {
      if (icon) {
        // Change to Sun/Moon icon or modify SVGs
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path>';
      }
      if (textSpan) textSpan.textContent = 'Light Mode Active';
    } else {
      if (icon) {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
      }
      if (textSpan) textSpan.textContent = 'Dark Mode Active';
    }
  }
}

/* ==========================================================================
   2. SMOOTH SCROLLING WITH ACTIVE NAV HIGHLIGHT
   ========================================================================== */
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  const navSections = [];
  
  links.forEach(link => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      navSections.push({ link, section: targetSection });
    }

    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Close mobile nav menu if open
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          if (navToggle) navToggle.classList.remove('open');
        }
      }
    });
  });

  // Highlight current nav links on scroll using IntersectionObserver
  if ('IntersectionObserver' in window && navSections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // focused in the viewport zone
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    navSections.forEach(item => observer.observe(item.section));
  }
}

/* ==========================================================================
   3. SCROLL-TRIGGERED ENTRY ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll, .glass-card, .timeline-item');
  if (animatedElements.length === 0) return;

  // Add baseline transition classes to detected elements
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    // Slight staggered delay for elegant listing flow
    el.style.transitionDelay = `${(index % 3) * 0.1}s`;
  });

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.05
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          // Keep element unobserved once animated to prevent repeating flash
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    animatedElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }
}

/* ==========================================================================
   4. BACK TO TOP SCROLL BUTTON
   ========================================================================== */
function initBackToTop() {
  // Create button dynamically if not hardcoded inside template
  let backBtn = document.getElementById('back-to-top');
  
  if (!backBtn) {
    backBtn = document.createElement('button');
    backBtn.id = 'back-to-top';
    backBtn.setAttribute('aria-label', 'Scroll back to top');
    
    // Pristine DevOps style for the dynamic button
    backBtn.style.position = 'fixed';
    backBtn.style.bottom = '30px';
    backBtn.style.right = '30px';
    backBtn.style.zIndex = '90';
    backBtn.style.width = '44px';
    backBtn.style.height = '44px';
    backBtn.style.borderRadius = '50%';
    backBtn.style.backgroundColor = 'var(--accent-blue)';
    backBtn.style.border = '1px solid var(--glass-border)';
    backBtn.style.color = '#ffffff';
    backBtn.style.cursor = 'pointer';
    backBtn.style.display = 'flex';
    backBtn.style.alignItems = 'center';
    backBtn.style.justifyContent = 'center';
    backBtn.style.opacity = '0';
    backBtn.style.visibility = 'hidden';
    backBtn.style.transform = 'translateY(15px)';
    backBtn.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    backBtn.style.boxShadow = '0 4px 20px rgba(59, 130, 246, 0.4)';
    
    // Simple Arrow Icon SVG
    backBtn.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width: 20px; height: 20px;">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    `;
    
    document.body.appendChild(backBtn);
  }

  // Monitor scroll height
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.style.opacity = '1';
      backBtn.style.visibility = 'visible';
      backBtn.style.transform = 'translateY(0)';
    } else {
      backBtn.style.opacity = '0';
      backBtn.style.visibility = 'hidden';
      backBtn.style.transform = 'translateY(15px)';
    }
  });

  // Click scroll trigger
  backBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Adding simple hover effects
  backBtn.addEventListener('mouseenter', () => {
    backBtn.style.backgroundColor = 'var(--accent-cyan)';
    backBtn.style.transform = 'scale(1.08) translateY(-2px)';
    backBtn.style.boxShadow = '0 6px 24px rgba(6, 182, 212, 0.6)';
  });

  backBtn.addEventListener('mouseleave', () => {
    backBtn.style.backgroundColor = 'var(--accent-blue)';
    backBtn.style.transform = 'scale(1) translateY(0)';
    backBtn.style.boxShadow = '0 4px 20px rgba(59, 130, 246, 0.4)';
  });
}

/* ==========================================================================
   5. ANIMATED NUMERICAL COUNTERS (Live Metrics)
   ========================================================================== */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll('.counter-number, [data-counter-target]');
  if (counterElements.length === 0) return;

  const runCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-counter-target') || el.textContent);
    const isDecimal = el.getAttribute('data-counter-decimal') === 'true' || el.textContent.includes('.');
    const duration = 2000; // 2 seconds total animation cycle
    const start = 0;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth ease-out function
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = start + easeProgress * (target - start);

      if (isDecimal) {
        el.textContent = currentValue.toFixed(2);
      } else {
        el.textContent = Math.floor(currentValue).toLocaleString();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Force final round to avoid precision gap
        el.textContent = isDecimal ? target.toFixed(2) : target.toLocaleString();
      }
    };

    requestAnimationFrame(animate);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target); // Trigger only once per viewport exit
        }
      });
    }, { threshold: 0.1 });

    counterElements.forEach(el => observer.observe(el));
  } else {
    // Direct trigger fallback
    counterElements.forEach(runCounter);
  }
}

/* ==========================================================================
   6. DEPLOYMENT & CORE NAVIGATION LINKS
   ========================================================================== */
function initButtonNavigation() {
  const deployBtns = document.querySelectorAll('.btn-deploy-trigger, #deploy-btn');
  const docBtns = document.querySelectorAll('.btn-doc-link');
  const workflowBtns = document.querySelectorAll('.btn-workflow-link');

  // Trigger deploy visual simulated alerts or page redirect links
  deployBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // If there is no href action, trigger an interactive container simulation
      if (!btn.getAttribute('href') || btn.getAttribute('href') === '#') {
        e.preventDefault();
        
        // Find existing terminal console wrapper or alert user
        const terminalLogs = document.getElementById('pipeline-console');
        if (terminalLogs) {
          terminalLogs.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const triggerSimBtn = document.getElementById('start-pipeline-btn');
          if (triggerSimBtn) triggerSimBtn.click();
        } else {
          // Fallback UI Notification Toast
          showNotificationToast('🐳 Container Deployment Initiated!', 'Success');
        }
      }
    });
  });

  // Set up notifications toasts helper
  function showNotificationToast(message, type) {
    let toast = document.createElement('div');
    toast.className = `toast-notif ${type.toLowerCase()}`;
    toast.textContent = message;

    // Apply baseline toast styles inline
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '30px';
    toast.style.zIndex = '1000';
    toast.style.padding = 'var(--spacing-sm) var(--spacing-lg)';
    toast.style.borderRadius = 'var(--radius-sm)';
    toast.style.background = 'var(--bg-secondary)';
    toast.style.borderLeft = '4px solid var(--accent-blue)';
    toast.style.boxShadow = '0 4px 24px rgba(0,0,0,0.5)';
    toast.style.fontSize = '0.85rem';
    toast.style.fontWeight = '600';
    toast.style.fontFamily = 'var(--font-mono)';
    toast.style.color = 'var(--text-bright)';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 100);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
}

/* ==========================================================================
   7. MOBILE RESPONISVE TOGGLER MENU
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleBtn.classList.toggle('open');
    navMenu.classList.toggle('active');
  });

  // Close when clicking outside of the active menu block
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      toggleBtn.classList.remove('open');
      navMenu.classList.remove('active');
    }
  });
}
