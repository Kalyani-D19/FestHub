/* ============================================================
   CUMMINS FEST HUB — enhancements.js
   Add <script src="enhancements.js" defer></script>
   just before </body> in index.html
   ============================================================ */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════
     1. SCROLL PROGRESS BAR
  ══════════════════════════════════════════════════════════ */
  const progressBar = document.getElementById('scroll-progress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = Math.round((scrollTop / docH) * 100) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ══════════════════════════════════════════════════════════
     2. SCROLL-TO-TOP BUTTON
  ══════════════════════════════════════════════════════════ */
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ══════════════════════════════════════════════════════════
     3. SCROLL POP-UP ANIMATIONS  (IntersectionObserver)
     Observes elements with [data-anim] attribute
  ══════════════════════════════════════════════════════════ */
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('popped');
        animObserver.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Observe all [data-anim] elements
  document.querySelectorAll('[data-anim]').forEach(el => animObserver.observe(el));

  // Also add data-anim to existing .glass-card, .event-card, .tech-card, etc. dynamically
  const autoAnimMap = [
    { sel: '.glass-card',      anim: 'pop-up'  },
    { sel: '.event-card',      anim: 'zoom'    },
    { sel: '.tech-card',       anim: 'pop-up'  },
    { sel: '.cultural-card',   anim: 'zoom'    },
    { sel: '.timeline-card',   anim: 'pop-up'  },
    { sel: '.upcoming-item',   anim: 'pop-left'},
    { sel: '.section-header',  anim: 'flip'    },
    { sel: '.stat-box',        anim: 'bounce'  },
  ];
  autoAnimMap.forEach(({ sel, anim }) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (!el.dataset.anim) {
        el.dataset.anim = anim;
        el.dataset.delay = String(Math.min(i * 100, 500));
        animObserver.observe(el);
      }
    });
  });

  /* ── Stripe wipe for section titles ── */
  const stripeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('wipe');
        stripeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stripe-reveal').forEach(el => stripeObserver.observe(el));

  /* ══════════════════════════════════════════════════════════
     4. ANIMATED COUNTERS
     Elements: <span class="counter-num" data-target="500">0</span>
  ══════════════════════════════════════════════════════════ */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(2, -10 * progress);
      el.textContent = Math.round(eased * target).toLocaleString() + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

  /* ══════════════════════════════════════════════════════════
     5. DECISION MAKER — WHICH FEST EVENT SUITS YOU?
  ══════════════════════════════════════════════════════════ */
  const QUESTIONS = [
    {
      id: 'q1',
      text: '🎯 What type of activity energises you the most?',
      options: [
        { icon: '🎨', label: 'Creating visual art & design', value: 'creative' },
        { icon: '💻', label: 'Building tech & coding', value: 'tech' },
        { icon: '🎭', label: 'Performing on stage', value: 'perform' },
        { icon: '🏆', label: 'Competing & winning', value: 'compete' },
      ]
    },
    {
      id: 'q2',
      text: '👥 What's your preferred team setup?',
      options: [
        { icon: '🧍', label: 'Solo — all by myself', value: 'solo' },
        { icon: '👫', label: 'Pair / small team (2–4)', value: 'small' },
        { icon: '👨‍👩‍👧‍👦', label: 'Large group (5–15)', value: 'large' },
        { icon: '🌐', label: 'Doesn\'t matter — flexible', value: 'any' },
      ]
    },
    {
      id: 'q3',
      text: '⏱ How long can you commit to preparation?',
      options: [
        { icon: '⚡', label: 'On the spot! Minimal prep', value: 'low' },
        { icon: '📅', label: 'A week of focused work', value: 'medium' },
        { icon: '🗓', label: 'Weeks of rehearsals / builds', value: 'high' },
        { icon: '🎲', label: 'Anything — I\'m all in', value: 'any' },
      ]
    },
    {
      id: 'q4',
      text: '💡 Which outcome matters most to you?',
      options: [
        { icon: '💰', label: 'Winning prizes & cash', value: 'prize' },
        { icon: '📸', label: 'Recognition & showcase', value: 'fame' },
        { icon: '🧠', label: 'Learning new skills', value: 'learn' },
        { icon: '🎉', label: 'Just having fun!', value: 'fun' },
      ]
    },
    {
      id: 'q5',
      text: '🌟 Pick the domain that excites you most right now:',
      options: [
        { icon: '🤖', label: 'Robotics & Automation', value: 'robo' },
        { icon: '🎤', label: 'Music & Singing', value: 'music' },
        { icon: '💃', label: 'Dance & Movement', value: 'dance' },
        { icon: '☁️', label: 'Cloud & AI Technology', value: 'cloud' },
      ]
    }
  ];

  // Result logic based on answers
  const RESULTS = {
    techHeavy: {
      icon: '⚙️',
      title: 'You\'re an AVISHKAR Star!',
      desc: 'Your analytical mindset, love for building things, and competitive drive make you a perfect fit for AVISHKAR — Cummins\' Technical Fest. Whether it\'s Pitch War, Robo Race, or Project Competition, you\'ll shine on the tech stage.',
      tags: ['Technical Fest', 'AVISHKAR', 'Innovation'],
      events: ['Robo Race', 'Pitch War', 'Labyrinth', 'Project Competition'],
      color: '#00f5ff',
      score: 92
    },
    culturalHeavy: {
      icon: '🎭',
      title: 'You Belong at ANANYA!',
      desc: 'Your expressive soul, love for performance, and creative energy make you a natural for ANANYA — the Cultural Fest. From the stage of Solo Dance to the drama of Skit, your talent will leave the audience spellbound.',
      tags: ['Cultural Fest', 'ANANYA', 'Performance'],
      events: ['Solo Dance', 'Group Singing', 'Drama', 'Skit'],
      color: '#ff2f7b',
      score: 88
    },
    workshopFit: {
      icon: '🛠️',
      title: 'Workshop Warrior!',
      desc: 'You\'re a learner at heart — hands-on, curious, and skill-hungry. The Workshops track is your playground: AWS, GitHub Copilot, Robo Car — you\'ll leave with real-world skills and a certificate to boot.',
      tags: ['Workshops', 'Skill-Building', 'Hands-On'],
      events: ['Robo Car Workshop', 'AWS Workshop', 'GitHub Copilot'],
      color: '#ffd93d',
      score: 85
    },
    competitionFit: {
      icon: '🏆',
      title: 'Competition Champ!',
      desc: 'You thrive under pressure and love the rush of competing! The Competitions section — Logo Making, Rangoli, Clay Ganesh — is where your creative-competitive spirit will flourish and win you glory.',
      tags: ['Competitions', 'Creative', 'Win Prizes'],
      events: ['Logo Making', 'Rangoli Competition', 'Clay Ganesh'],
      color: '#7b2fff',
      score: 90
    },
    allRounder: {
      icon: '🌟',
      title: 'The All-Rounder!',
      desc: 'You\'re built for everything! With your open, enthusiastic personality you\'ll thrive across ANANYA, AVISHKAR, Workshops, and Competitions alike. Sign up for multiple events and experience the full magic of Cummins Fest!',
      tags: ['Everything!', 'ANANYA', 'AVISHKAR', 'Workshops'],
      events: ['All Events — Go wild!'],
      color: '#00f5ff',
      score: 95
    }
  };

  function decideResult(answers) {
    const techKeywords   = ['tech', 'compete', 'robo', 'cloud'];
    const culturalKeywords = ['perform', 'dance', 'music'];
    const workshopKeywords = ['learn', 'cloud', 'tech'];
    const competitionKeywords = ['creative', 'solo'];

    let techScore = 0, culturalScore = 0, workshopScore = 0, competitionScore = 0;

    answers.forEach(a => {
      if (!a) return;
      if (techKeywords.some(k => a.includes(k)))        techScore++;
      if (culturalKeywords.some(k => a.includes(k)))    culturalScore++;
      if (workshopKeywords.some(k => a.includes(k)))    workshopScore++;
      if (competitionKeywords.some(k => a.includes(k))) competitionScore++;
      if (a === 'any' || a === 'fun')                    { techScore += 0.5; culturalScore += 0.5; workshopScore += 0.5; }
    });

    const max = Math.max(techScore, culturalScore, workshopScore, competitionScore);
    // Tie → all-rounder
    if ([techScore, culturalScore, workshopScore, competitionScore].filter(s => s === max).length >= 3) return RESULTS.allRounder;
    if (techScore === max)        return RESULTS.techHeavy;
    if (culturalScore === max)    return RESULTS.culturalHeavy;
    if (workshopScore === max)    return RESULTS.workshopFit;
    if (competitionScore === max) return RESULTS.competitionFit;
    return RESULTS.allRounder;
  }

  /* Build modal HTML */
  const overlay = document.getElementById('decision-overlay');
  const panel   = document.getElementById('decision-panel');

  let currentStep = 0;
  let answers     = Array(QUESTIONS.length).fill(null);

  function renderStep() {
    const q   = QUESTIONS[currentStep];
    const pct = Math.round(((currentStep) / QUESTIONS.length) * 100);

    panel.innerHTML = `
      <button class="dm-close" id="dm-close-btn">✕</button>
      <div class="dm-title">Fest Finder 🎯</div>
      <div class="dm-subtitle">// Which event is made for YOU?</div>

      <div class="dm-progress-wrap">
        <div class="dm-progress-bar" style="width:${pct}%"></div>
      </div>
      <div class="dm-step-info">Step ${currentStep + 1} of ${QUESTIONS.length}</div>

      <div class="dm-question">${q.text}</div>

      <div class="dm-options">
        ${q.options.map((opt, i) => `
          <button class="dm-opt ${answers[currentStep] === opt.value ? 'selected' : ''}"
                  data-value="${opt.value}" onclick="window._dmSelect(${i})">
            <span class="opt-icon">${opt.icon}</span>
            ${opt.label}
          </button>
        `).join('')}
      </div>

      <div class="dm-nav">
        <button class="dm-btn dm-btn-secondary" onclick="window._dmBack()">← Back</button>
        <button class="dm-btn dm-btn-primary" id="dm-next-btn"
          onclick="window._dmNext()"
          ${!answers[currentStep] ? 'disabled' : ''}>
          ${currentStep === QUESTIONS.length - 1 ? 'See My Result ✨' : 'Next →'}
        </button>
      </div>
    `;
    document.getElementById('dm-close-btn').addEventListener('click', closeDecision);
  }

  function renderResult() {
    const result = decideResult(answers);
    const eventsHtml = result.events.map(e => `<span class="dm-result-tag">${e}</span>`).join('');
    const circumference = 2 * Math.PI * 40;
    const dash = circumference * (result.score / 100);

    panel.innerHTML = `
      <button class="dm-close" id="dm-close-btn">✕</button>
      <div class="dm-title">Your Result!</div>
      <div class="dm-subtitle">// Based on your answers</div>

      <div class="dm-result show">
        <div class="dm-result-icon">${result.icon}</div>
        <div class="dm-result-title">${result.title}</div>

        <div class="dm-result-score">
          <div class="dm-score-ring">
            <svg viewBox="0 0 100 100" width="100" height="100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="8"/>
              <circle cx="50" cy="50" r="40" fill="none"
                stroke="${result.color}" stroke-width="8"
                stroke-dasharray="${dash} ${circumference}"
                stroke-linecap="round">
                <animate attributeName="stroke-dasharray"
                  from="0 ${circumference}" to="${dash} ${circumference}"
                  dur="1.2s" ease="ease-out" fill="freeze"/>
              </circle>
            </svg>
            <div class="score-txt">${result.score}%</div>
          </div>
        </div>

        <div class="dm-result-body">${result.desc}</div>
        <div class="dm-result-tags">${eventsHtml}</div>

        <div class="dm-nav">
          <button class="dm-btn dm-btn-secondary" onclick="window._dmRetake()">↺ Retake</button>
          <button class="dm-btn dm-btn-primary" onclick="window._dmGoTo('${result.tags[0]}')">
            Explore Events →
          </button>
        </div>
      </div>
    `;
    document.getElementById('dm-close-btn').addEventListener('click', closeDecision);
  }

  /* Exposed functions */
  window._dmSelect = function (optIdx) {
    answers[currentStep] = QUESTIONS[currentStep].options[optIdx].value;
    // Re-render to update selected state & enable Next
    renderStep();
  };
  window._dmNext = function () {
    if (!answers[currentStep]) return;
    if (currentStep < QUESTIONS.length - 1) {
      currentStep++;
      renderStep();
    } else {
      renderResult();
    }
  };
  window._dmBack = function () {
    if (currentStep > 0) { currentStep--; renderStep(); }
    else closeDecision();
  };
  window._dmRetake = function () {
    currentStep = 0;
    answers = Array(QUESTIONS.length).fill(null);
    renderStep();
  };
  window._dmGoTo = function (tag) {
    closeDecision();
    const tagLower = tag.toLowerCase();
    let targetId = 'cultural';
    if (tagLower.includes('technical') || tagLower.includes('avishkar')) targetId = 'technical';
    else if (tagLower.includes('workshop'))   targetId = 'workshops';
    else if (tagLower.includes('competition')) targetId = 'competitions';
    else if (tagLower.includes('cultural') || tagLower.includes('ananya')) targetId = 'cultural';
    const sec = document.getElementById(targetId);
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  };

  function openDecision() {
    currentStep = 0;
    answers = Array(QUESTIONS.length).fill(null);
    renderStep();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDecision() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // FAB button
  document.getElementById('decision-fab').addEventListener('click', openDecision);

  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeDecision();
  });

  // Keyboard: Escape closes
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeDecision();
  });

  /* ══════════════════════════════════════════════════════════
     6. PARALLAX HERO GLOW on mouse move
  ══════════════════════════════════════════════════════════ */
  const heroGlow = document.querySelector('.hero-glow');
  if (heroGlow) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      heroGlow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
  }

  /* ══════════════════════════════════════════════════════════
     7. CURSOR GLOW TRAIL
  ══════════════════════════════════════════════════════════ */
  const trail = document.createElement('div');
  trail.style.cssText = `
    position:fixed;pointer-events:none;z-index:9000;
    width:20px;height:20px;border-radius:50%;
    background:radial-gradient(circle,rgba(0,245,255,0.4),transparent 70%);
    transform:translate(-50%,-50%);
    transition:left 0.08s ease,top 0.08s ease;
  `;
  document.body.appendChild(trail);
  document.addEventListener('mousemove', e => {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  });

  /* ══════════════════════════════════════════════════════════
     8. TYPED HERO SUBTEXT
  ══════════════════════════════════════════════════════════ */
  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) {
    const phrases = [
      'Where passion meets purpose.',
      'Experience culture. Build technology.',
      'Dance. Code. Create. Compete.',
      'The grandest celebration at Cummins.'
    ];
    let pi = 0, ci = 0, deleting = false;
    heroSub.textContent = '';
    function type() {
      const phrase = phrases[pi % phrases.length];
      if (!deleting) {
        heroSub.textContent = phrase.slice(0, ++ci);
        if (ci === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
      } else {
        heroSub.textContent = phrase.slice(0, --ci);
        if (ci === 0) { deleting = false; pi++; setTimeout(type, 300); return; }
      }
      setTimeout(type, deleting ? 35 : 65);
    }
    setTimeout(type, 1200);
  }

  console.log('%cCummins Fest Hub ✦', 'font-family:monospace;font-size:20px;color:#00f5ff;font-weight:bold');
  console.log('%cBuilt with 💙 by the Fest Committee', 'font-size:12px;color:#8892b0');

})();
