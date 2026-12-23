/* ==========================================================
   GSAP Calm Login — Smooth Choreography & Micro-Interactions
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const hasGsap = typeof window.gsap !== 'undefined';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // DOM references
  const card = document.getElementById('loginCard');
  const spotlight = document.getElementById('cardSpotlight');
  const particlesContainer = document.getElementById('particles');
  const form = document.getElementById('authForm');
  const formView = document.getElementById('formView');
  const successView = document.getElementById('successView');
  const formTitle = document.getElementById('formTitle');
  const formSubtitle = document.getElementById('formSubtitle');
  const nameFieldWrap = document.getElementById('nameFieldWrap');
  const fullNameInput = document.getElementById('fullName');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const togglePwBtn = document.getElementById('togglePw');
  const formMeta = document.getElementById('formMeta');
  const formHint = document.getElementById('formHint');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const switchText = document.getElementById('switchText');
  const switchModeBtn = document.getElementById('switchModeBtn');
  const forgotLink = document.getElementById('forgotLink');
  const backBtn = document.getElementById('backBtn');
  const successTitle = document.getElementById('successTitle');
  const successSubtitle = document.getElementById('successSubtitle');
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  let isSignUp = false;
  let currentTheme = 'teal';
  let isSubmitting = false;

  const themes = {
    teal: {
      label: 'Aurora',
      '--bg-1': '#08101c',
      '--bg-2': '#0f1b2e',
      '--accent-1': '#6ee7d8',
      '--accent-2': '#8ec5fc',
      '--orb-1': 'rgba(94, 234, 212, 0.24)',
      '--orb-2': 'rgba(125, 211, 252, 0.20)',
      '--orb-3': 'rgba(165, 180, 252, 0.16)',
      '--btn-text': '#062028'
    },
    dusk: {
      label: 'Lavender Dusk',
      '--bg-1': '#120d1d',
      '--bg-2': '#1f1632',
      '--accent-1': '#d8b4fe',
      '--accent-2': '#f9a8d4',
      '--orb-1': 'rgba(192, 132, 252, 0.23)',
      '--orb-2': 'rgba(244, 114, 182, 0.18)',
      '--orb-3': 'rgba(129, 140, 248, 0.17)',
      '--btn-text': '#20102b'
    }
  };

  /* ---------- Soft Hint Helper ---------- */
  function showHint(message, isError = true) {
    formHint.textContent = message;
    formHint.style.color = isError ? 'var(--error)' : 'var(--accent-1)';
    if (hasGsap) {
      gsap.fromTo(
        formHint,
        { opacity: 0, y: -4 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    } else {
      formHint.style.opacity = '1';
    }
  }

  function clearHint() {
    if (!formHint.textContent) return;
    if (hasGsap) {
      gsap.to(formHint, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          formHint.textContent = '';
        }
      });
    } else {
      formHint.textContent = '';
      formHint.style.opacity = '0';
    }
  }

  /* ---------- Theme Switcher (Smooth GSAP CSS Var Tween) ---------- */
  themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'teal' ? 'dusk' : 'teal';
    const next = themes[currentTheme];
    themeLabel.textContent = next.label;

    const vars = { ...next };
    delete vars.label;

    if (hasGsap && !prefersReduced) {
      gsap.to(document.documentElement, {
        ...vars,
        duration: 1.1,
        ease: 'sine.inOut'
      });
      gsap.fromTo(
        themeToggle.querySelector('.theme-dot'),
        { scale: 0.7 },
        { scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    } else {
      Object.entries(vars).forEach(([k, v]) => {
        document.documentElement.style.setProperty(k, v);
      });
    }
  });

  /* ---------- Password Show / Hide ---------- */
  togglePwBtn.addEventListener('click', () => {
    const showing = passwordInput.type === 'text';
    passwordInput.type = showing ? 'password' : 'text';
    togglePwBtn.classList.toggle('is-visible', !showing);
    togglePwBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');

    if (hasGsap && !prefersReduced) {
      gsap.fromTo(
        togglePwBtn,
        { scale: 0.86, rotate: showing ? -8 : 8 },
        { scale: 1, rotate: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  });

  /* ---------- Forgot Password Hint ---------- */
  forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    showHint('We would send a calm reset link to your email.', false);
  });

  /* ---------- Input Focus Line Animation ---------- */
  document.querySelectorAll('.field input').forEach((input) => {
    const line = input.closest('.field').querySelector('.field-line');
    input.addEventListener('focus', () => {
      clearHint();
      if (hasGsap && line) {
        gsap.to(line, {
          scaleX: 1,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out'
        });
      }
    });
    input.addEventListener('blur', () => {
      if (hasGsap && line) {
        gsap.to(line, {
          scaleX: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in'
        });
      }
    });
  });

  /* ---------- Smooth Sign In <-> Sign Up Switch ---------- */
  switchModeBtn.addEventListener('click', () => {
    isSignUp = !isSignUp;
    clearHint();

    const newTitle = isSignUp ? 'Create account' : 'Welcome back';
    const newSub = isSignUp
      ? 'Start your journey in a quiet, focused space'
      : 'Sign in to continue to your calm space';
    const newBtn = isSignUp ? 'Create Account' : 'Sign In';
    const newSwitchText = isSignUp ? 'Already have an account?' : 'New here?';
    const newSwitchBtn = isSignUp ? 'Sign in' : 'Create account';

    if (hasGsap && !prefersReduced) {
      gsap.to([formTitle, formSubtitle], {
        opacity: 0,
        y: -8,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          formTitle.textContent = newTitle;
          formSubtitle.textContent = newSub;
          gsap.fromTo(
            [formTitle, formSubtitle],
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.42, stagger: 0.05, ease: 'power3.out' }
          );
        }
      });

      gsap.to(nameFieldWrap, {
        height: isSignUp ? 'auto' : 0,
        opacity: isSignUp ? 1 : 0,
        marginBottom: isSignUp ? 18 : 0,
        duration: 0.48,
        ease: 'power3.inOut'
      });

      gsap.to(formMeta, {
        opacity: isSignUp ? 0.45 : 1,
        duration: 0.3
      });

      gsap.fromTo(
        btnText,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          onStart: () => {
            btnText.textContent = newBtn;
          }
        }
      );
    } else {
      formTitle.textContent = newTitle;
      formSubtitle.textContent = newSub;
      btnText.textContent = newBtn;
      nameFieldWrap.style.height = isSignUp ? 'auto' : '0';
      nameFieldWrap.style.opacity = isSignUp ? '1' : '0';
      nameFieldWrap.style.marginBottom = isSignUp ? '18px' : '0';
    }

    nameFieldWrap.setAttribute('aria-hidden', String(!isSignUp));
    fullNameInput.tabIndex = isSignUp ? 0 : -1;
    switchText.textContent = newSwitchText;
    switchModeBtn.textContent = newSwitchBtn;
  });

  /* ---------- Form Submit & Success Animation ---------- */
  function showSuccess() {
    const rawName = (isSignUp ? fullNameInput.value : usernameInput.value).trim();
    const displayName = rawName.split('@')[0].split(' ')[0] || 'friend';

    successTitle.textContent = isSignUp ? `Welcome, ${displayName}` : `Welcome back, ${displayName}`;
    successSubtitle.textContent = isSignUp
      ? 'Your calm space is ready. Take a deep breath and explore.'
      : 'Good to see you again. Enjoy a peaceful, focused session.';

    if (!hasGsap || prefersReduced) {
      formView.hidden = true;
      successView.hidden = false;
      return;
    }

    const circle = successView.querySelector('.check-circle');
    const path = successView.querySelector('.check-path');
    const cLen = circle.getTotalLength();
    const pLen = path.getTotalLength();

    gsap.set(circle, { strokeDasharray: cLen, strokeDashoffset: cLen });
    gsap.set(path, { strokeDasharray: pLen, strokeDashoffset: pLen });

    const tl = gsap.timeline();
    tl.to(formView, {
      opacity: 0,
      y: -14,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        formView.hidden = true;
        successView.hidden = false;
      }
    })
      .fromTo(
        successView,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      )
      .to(circle, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }, '-=0.2')
      .to(path, { strokeDashoffset: 0, duration: 0.48, ease: 'power3.out' }, '-=0.25');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const userVal = usernameInput.value.trim();
    const passVal = passwordInput.value.trim();
    const nameVal = fullNameInput.value.trim();

    if ((isSignUp && !nameVal) || !userVal || !passVal) {
      showHint('Please fill in all fields to continue.');
      if (hasGsap && !prefersReduced) {
        gsap.fromTo(
          card,
          { x: -7 },
          {
            x: 0,
            duration: 0.5,
            ease: 'elastic.out(1.2, 0.35)'
          }
        );
      }
      return;
    }

    if (passVal.length < 4) {
      showHint('Password should be at least 4 characters.');
      return;
    }

    clearHint();
    isSubmitting = true;
    submitBtn.classList.add('is-loading');

    setTimeout(() => {
      submitBtn.classList.remove('is-loading');
      isSubmitting = false;
      showSuccess();
    }, 950);
  });

  backBtn.addEventListener('click', () => {
    form.reset();
    clearHint();
    if (isSignUp) {
      isSignUp = false;
      formTitle.textContent = 'Welcome back';
      formSubtitle.textContent = 'Sign in to continue to your calm space';
      btnText.textContent = 'Sign In';
      switchText.textContent = 'New here?';
      switchModeBtn.textContent = 'Create account';
      nameFieldWrap.style.height = '0';
      nameFieldWrap.style.opacity = '0';
      nameFieldWrap.style.marginBottom = '0';
      nameFieldWrap.setAttribute('aria-hidden', 'true');
      fullNameInput.tabIndex = -1;
      formMeta.style.opacity = '1';
    }
    if (!hasGsap || prefersReduced) {
      successView.hidden = true;
      formView.hidden = false;
      return;
    }

    gsap.to(successView, {
      opacity: 0,
      y: 12,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        successView.hidden = true;
        formView.hidden = false;
        gsap.fromTo(
          formView,
          { opacity: 0, y: -12 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
    });
  });

  /* ---------- Bail out gracefully if GSAP unavailable ---------- */
  if (!hasGsap || prefersReduced) return;

  /* ---------- 1. Coordinated Calm Entrance Timeline ---------- */
  const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });

  entrance
    .from(card, {
      y: 34,
      scale: 0.96,
      opacity: 0,
      duration: 1.05,
      ease: 'expo.out'
    })
    .from(
      '.anim-item',
      {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.075
      },
      '-=0.68'
    )
    .from(
      themeToggle,
      {
        y: -12,
        opacity: 0,
        duration: 0.65
      },
      '-=0.6'
    );

  /* ---------- 2. Ambient Breathing Orbs ---------- */
  gsap.to('.orb-1', {
    x: 60,
    y: 45,
    scale: 1.12,
    duration: 11,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to('.orb-2', {
    x: -55,
    y: -40,
    scale: 1.16,
    duration: 13,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to('.orb-3', {
    x: -45,
    y: 35,
    scale: 0.9,
    opacity: 0.75,
    duration: 9.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  /* ---------- 3. Gentle Floating Light Motes ---------- */
  const particleCount = 18;
  for (let i = 0; i < particleCount; i++) {
    const dot = document.createElement('span');
    dot.className = 'particle';
    const size = gsap.utils.random(2.5, 5.5);
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${gsap.utils.random(5, 95)}%`;
    dot.style.top = `${gsap.utils.random(10, 95)}%`;
    particlesContainer.appendChild(dot);

    gsap.to(dot, {
      y: gsap.utils.random(-90, -170),
      x: gsap.utils.random(-28, 28),
      opacity: gsap.utils.random(0.18, 0.52),
      duration: gsap.utils.random(6, 12),
      delay: gsap.utils.random(0, 5),
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  /* ---------- 4. Subtle Brand Mark Float ---------- */
  gsap.to('.brand-mark svg', {
    y: -3,
    rotate: 6,
    duration: 4.2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  /* ---------- 5. Buttery 3D Tilt & Cursor Spotlight ---------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    const rotateXTo = gsap.quickTo(card, 'rotationX', { duration: 0.65, ease: 'power3.out' });
    const rotateYTo = gsap.quickTo(card, 'rotationY', { duration: 0.65, ease: 'power3.out' });
    const spotXTo = gsap.quickTo(spotlight, 'left', { duration: 0.35, ease: 'power2.out' });
    const spotYTo = gsap.quickTo(spotlight, 'top', { duration: 0.35, ease: 'power2.out' });

    card.addEventListener('pointerenter', () => {
      gsap.to(spotlight, { opacity: 1, duration: 0.45, ease: 'power2.out' });
    });

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const nx = (px / rect.width) - 0.5;
      const ny = (py / rect.height) - 0.5;

      rotateYTo(nx * 6.5);
      rotateXTo(-ny * 6.5);
      spotXTo(px);
      spotYTo(py);
    });

    card.addEventListener('pointerleave', () => {
      rotateXTo(0);
      rotateYTo(0);
      gsap.to(spotlight, { opacity: 0, duration: 0.5, ease: 'power2.out' });
    });

    /* ---------- 6. Magnetic Button & Shimmer ---------- */
    const btnXTo = gsap.quickTo(submitBtn, 'x', { duration: 0.4, ease: 'power3.out' });
    const btnYTo = gsap.quickTo(submitBtn, 'y', { duration: 0.4, ease: 'power3.out' });
    const shimmer = submitBtn.querySelector('.btn-shimmer');

    submitBtn.addEventListener('pointerenter', () => {
      gsap.fromTo(
        shimmer,
        { x: '-120%' },
        { x: '120%', duration: 0.9, ease: 'power2.inOut' }
      );
    });

    submitBtn.addEventListener('pointermove', (e) => {
      const r = submitBtn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btnXTo(dx);
      btnYTo(dy);
    });

    submitBtn.addEventListener('pointerleave', () => {
      btnXTo(0);
      btnYTo(0);
    });
  }
});
