/* ==========================================================================
   Kishor.tech — Ultra-Fast Edge Interactive Engine (Deferred, Non-Blocking)
   ========================================================================== */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Grandmaster Chess Knight Opening Overlay (Light Mode, <1.15s, Non-Blocking)
  function playChessOpening(forceReplay) {
    var overlay = document.getElementById('chess-intro');
    if (!overlay) return;

    if (reducedMotion && !forceReplay) {
      overlay.hidden = true;
      return;
    }

    if (!forceReplay) {
      try {
        if (sessionStorage.getItem('kkp_chess_seen') === '1') {
          overlay.hidden = true;
          return;
        }
        sessionStorage.setItem('kkp_chess_seen', '1');
      } catch (_) {}
    }

    overlay.hidden = false;
    overlay.classList.remove('is-hiding');
    var knight = document.getElementById('chess-knight');
    var statusEl = document.getElementById('chess-move-label');
    var sqs = overlay.querySelectorAll('.chess-sq');
    sqs.forEach(function (s) { s.classList.remove('is-step', 'is-mate'); });

    function setSquare(r, c, cls) {
      var target = overlay.querySelector('[data-rc="' + r + '-' + c + '"]');
      if (target) target.classList.add(cls);
      if (knight) {
        knight.style.transform = 'translate(' + (c * 100) + '%, ' + (r * 100) + '%)';
      }
    }

    // Knight L-move sequence: (3,0) -> (1,1) -> (0,3) Checkmate!
    setSquare(3, 0, 'is-step');
    if (statusEl) statusEl.textContent = '1. Nb1 — Architecture Initialized';

    var t1 = setTimeout(function () {
      setSquare(1, 1, 'is-step');
      if (statusEl) statusEl.textContent = '2. Nc3 — Sub-500ms Runtime Locked';
    }, 280);

    var t2 = setTimeout(function () {
      setSquare(0, 3, 'is-mate');
      if (statusEl) statusEl.textContent = '3. Nd5# — Production Ready';
    }, 610);

    var t3 = setTimeout(function () {
      dismiss();
    }, 1150);

    function dismiss() {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      overlay.classList.add('is-hiding');
      setTimeout(function () {
        overlay.hidden = true;
      }, 360);
    }

    overlay.onclick = dismiss;
    var skipBtn = document.getElementById('chess-skip-btn');
    if (skipBtn) skipBtn.onclick = dismiss;
  }

  playChessOpening(false);
  var replayBtn = document.getElementById('replay-chess-btn');
  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      playChessOpening(true);
    });
  }

  // 2. Copy Email Micro-Interaction
  (function initCopyEmail() {
    var btn = document.getElementById('copy-email-btn');
    if (!btn || !navigator.clipboard) return;
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(function () {
        btn.textContent = 'Email copied';
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.textContent = 'Copy Email';
          btn.classList.remove('is-copied');
        }, 2200);
      });
    });
  })();

  // 3. Live Visitor Telemetry (0ms Cached Render + Edge Sync)
  (function initVisitorCounter() {
    var countEl = document.getElementById('visitor-count');
    var topCountEl = document.getElementById('visitor-count-top');
    var latencyEl = document.getElementById('edge-latency');
    if (!countEl) return;

    function setDisplay(val) {
      countEl.textContent = val;
      if (topCountEl) topCountEl.textContent = val;
      try { localStorage.setItem('kishor_visitor_telemetry', val); } catch (_) {}
    }

    try {
      var cached = localStorage.getItem('kishor_visitor_telemetry');
      if (cached) {
        countEl.textContent = cached;
        if (topCountEl) topCountEl.textContent = cached;
      }
    } catch (_) {}

    var t0 = performance.now();
    fetch('https://macos.kishor.tech/api/visitors?inc=true', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-cache'
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Primary unavailable');
        var latency = Math.max(8, Math.round(performance.now() - t0));
        if (latencyEl) latencyEl.textContent = latency + 'ms';
        return res.json();
      })
      .then(function (data) {
        if (data && (data.formatted || data.count)) {
          setDisplay(data.formatted || Number(data.count).toLocaleString());
        }
      })
      .catch(function () {
        var tLocal = performance.now();
        fetch('/api/visitors?inc=true')
          .then(function (res) {
            if (!res.ok) throw new Error('Fallback unavailable');
            var latency = Math.max(8, Math.round(performance.now() - tLocal));
            if (latencyEl) latencyEl.textContent = latency + 'ms';
            return res.json();
          })
          .then(function (data) {
            if (data && (data.formatted || data.count)) {
              setDisplay(data.formatted || Number(data.count).toLocaleString());
            }
          })
          .catch(function () {});
      });
  })();

  // 4. Scroll-Reveal, Hand-Drawn Pen Underlines, Color-Morphing Navbar & Spotlight Cards
  (function initChoreography() {
    var reveals = document.querySelectorAll('.reveal');
    var pens = document.querySelectorAll('.u-pen');

    if (!('IntersectionObserver' in window) || reducedMotion) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
      pens.forEach(function (el) { el.classList.add('is-drawn'); });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              entry.target.querySelectorAll('.u-pen').forEach(function (u) {
                u.classList.add('is-drawn');
              });
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.09, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach(function (el) { revealObserver.observe(el); });
    }

    // Color-Morphing Gliding Navbar Pill
    var sections = ['cinematic-intro', 'overview', 'governance', 'experience', 'systems', 'terminal-lab', 'reviews', 'hire', 'certifications', 'ecosystem'];
    var navSegment = document.getElementById('nav-segment');
    var navGlide = document.getElementById('nav-glide-pill');
    var navLinks = document.querySelectorAll('.nav-item[data-nav]');
    var hoveredLink = null;

    var tonePalette = {
      violet:  { bg: '#efe4ff', border: 'rgba(124, 58, 237, 0.28)', text: '#5b21b6' },
      teal:    { bg: '#ccfbf1', border: 'rgba(13, 148, 136, 0.30)', text: '#115e59' },
      emerald: { bg: '#dcfce7', border: 'rgba(16, 185, 129, 0.32)', text: '#065f46' },
      sky:     { bg: '#dbeafe', border: 'rgba(37, 99, 235, 0.28)',  text: '#1e40af' },
      rose:    { bg: '#fce7f3', border: 'rgba(219, 39, 119, 0.28)', text: '#9d174d' },
      amber:   { bg: '#fef3c7', border: 'rgba(217, 119, 6, 0.32)',  text: '#92400e' },
      indigo:  { bg: '#e0e7ff', border: 'rgba(79, 70, 229, 0.28)',  text: '#3730a3' }
    };

    function moveGlideTo(linkEl) {
      if (!navGlide || !navSegment || !linkEl) return;
      var segRect = navSegment.getBoundingClientRect();
      var linkRect = linkEl.getBoundingClientRect();
      if (!segRect.width || !linkRect.width) return;

      var tone = tonePalette[linkEl.getAttribute('data-tone')] || tonePalette.violet;
      navGlide.style.width = linkRect.width + 'px';
      navGlide.style.transform = 'translateX(' + (linkRect.left - segRect.left - 4) + 'px)';
      navGlide.style.backgroundColor = tone.bg;
      navGlide.style.borderColor = tone.border;
      navGlide.style.opacity = '1';

      navLinks.forEach(function (l) {
        l.style.color = l === linkEl ? tone.text : '';
      });
    }

    function syncActiveGlide() {
      var activeEl = navSegment ? navSegment.querySelector('.nav-item.is-active') : null;
      moveGlideTo(hoveredLink || activeEl || navLinks[0]);
    }

    navLinks.forEach(function (link) {
      link.addEventListener('mouseenter', function () { hoveredLink = link; moveGlideTo(link); });
      link.addEventListener('focus', function () { hoveredLink = link; moveGlideTo(link); });
    });

    if (navSegment) {
      navSegment.addEventListener('mouseleave', function () {
        hoveredLink = null;
        syncActiveGlide();
      });
    }

    window.addEventListener('resize', syncActiveGlide);
    setTimeout(syncActiveGlide, 50);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncActiveGlide);
    }

    if ('IntersectionObserver' in window) {
      var sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.id;
              navLinks.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
              });
              if (!hoveredLink) syncActiveGlide();
            }
          });
        },
        { rootMargin: '-28% 0px -55% 0px' }
      );
      sections.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      });
    }

    // Top Scroll Progress Bar
    var progEl = document.getElementById('scroll-progress');
    if (progEl) {
      window.addEventListener('scroll', function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        progEl.style.transform = 'scaleX(' + pct + ')';
      }, { passive: true });
    }

    // Dynamic Cursor Spotlight on Cards (subtle warm pastel glow)
    if (!reducedMotion) {
      document.querySelectorAll('.shadcn-card').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
          var rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
          card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
        }, { passive: true });
      });
    }
  })();

  // 5. Kinetic Falling-Word Hero Rotator
  (function initKineticHero() {
    var slot = document.getElementById('kinetic-slot');
    if (!slot || reducedMotion) return;
    var words = Array.prototype.slice.call(slot.querySelectorAll('.kinetic-word'));
    if (words.length < 2) return;

    var idx = 0;
    var paused = false;

    function syncWidth(targetEl) {
      if (!targetEl) return;
      var w = Math.ceil(targetEl.getBoundingClientRect().width);
      if (w > 0) slot.style.width = w + 'px';
    }

    syncWidth(words[0]);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { syncWidth(words[idx]); });
    }
    window.addEventListener('resize', function () { syncWidth(words[idx]); });
    slot.addEventListener('mouseenter', function () { paused = true; });
    slot.addEventListener('mouseleave', function () { paused = false; });

    function stepWord() {
      var prev = words[idx];
      idx = (idx + 1) % words.length;
      var next = words[idx];
      next.classList.remove('is-exiting');
      prev.classList.remove('is-current');
      prev.classList.add('is-exiting');
      void next.offsetWidth;
      next.classList.add('is-current');
      syncWidth(next);
      setTimeout(function () { prev.classList.remove('is-exiting'); }, 620);
    }

    slot.addEventListener('click', stepWord);
    setInterval(function () {
      if (!paused && !document.hidden) stepWord();
    }, 2550);
  })();

  // 6. Governance, SLO, Databricks Unity & XOps Interactive Console Tabs
  (function initGovernanceTabs() {
    var btns = document.querySelectorAll('.gov-tab');
    var panels = document.querySelectorAll('.gov-panel');
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-gov');
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-gov-panel') !== target;
        });
      });
    });
  })();

  // 7. Interactive Project Flashcards & Domain Filter Tabs
  (function initFlashcards() {
    var cards = document.querySelectorAll('.flashcard');
    cards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        card.classList.toggle('is-flipped');
      });
    });

    var tabs = document.querySelectorAll('.tab-trigger');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-filter');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        cards.forEach(function (card) {
          var cats = (card.getAttribute('data-category') || '').split(/\s+/);
          var match = filter === 'all' || cats.indexOf(filter) !== -1;
          card.hidden = !match;
          if (!match) card.classList.remove('is-flipped');
        });
      });
    });
  })();

  // 8. Wispr-Style Certificate Carousel
  (function initCertSlider() {
    var track = document.getElementById('cert-slider-track');
    var prevBtn = document.getElementById('cert-prev');
    var nextBtn = document.getElementById('cert-next');
    if (!track) return;

    var originals = Array.prototype.slice.call(track.children);
    originals.forEach(function (slide) {
      var clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    var paused = false;
    track.addEventListener('mouseenter', function () { paused = true; });
    track.addEventListener('mouseleave', function () { paused = false; });
    track.addEventListener('touchstart', function () { paused = true; }, { passive: true });
    track.addEventListener('touchend', function () { setTimeout(function () { paused = false; }, 1800); }, { passive: true });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        paused = true;
        track.scrollBy({ left: -360, behavior: 'smooth' });
        setTimeout(function () { paused = false; }, 2200);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        paused = true;
        track.scrollBy({ left: 360, behavior: 'smooth' });
        setTimeout(function () { paused = false; }, 2200);
      });
    }

    if (!reducedMotion) {
      (function tick() {
        if (!paused) {
          track.scrollLeft += 0.55;
          var half = track.scrollWidth / 2;
          if (track.scrollLeft >= half) track.scrollLeft -= half;
        }
        requestAnimationFrame(tick);
      })();
    }
  })();

  // 9. Contract / Consulting Track Selector
  (function initHireSelector() {
    var cards = document.querySelectorAll('.hire-card');
    var nameEl = document.getElementById('selected-track-name');
    var descEl = document.getElementById('selected-track-desc');
    var ctaEl = document.getElementById('selected-track-cta');
    if (!cards.length || !nameEl || !descEl || !ctaEl) return;

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        cards.forEach(function (c) { c.classList.remove('is-selected'); });
        card.classList.add('is-selected');

        var track = card.getAttribute('data-track') || 'Contract Build';
        var summary = card.getAttribute('data-summary') || '';
        var subject = card.getAttribute('data-subject') || 'Project Inquiry — kishor.tech';

        nameEl.textContent = track;
        descEl.textContent = summary;
        ctaEl.innerHTML = 'Start ' + track.split(' ')[0] + ' Inquiry &#8599;';
        ctaEl.setAttribute('href', 'mailto:kishor.ruet.cse@gmail.com?subject=' + encodeURIComponent(subject));
      });
    });
  })();

  // 10. macOS Sequoia Light-Mode Interactive Terminal (zsh — kishor@macbook-pro)
  (function initMacTerminal() {
    var out = document.getElementById('term-output');
    var form = document.getElementById('term-form');
    var input = document.getElementById('term-input');
    var ghost = document.getElementById('term-ghost');
    var tabHint = document.getElementById('term-tab-hint');
    var shell = document.getElementById('term-input-shell');
    var win = document.getElementById('mac-terminal-window');
    var chips = document.querySelectorAll('[data-term-cmd]');
    if (!out || !form || !input) return;

    var commands = {
      help: [
        'Available commands (press Tab to autocomplete, ↑/↓ for history):',
        '  neofetch    — Apple M4 Pro light-mode architect system card',
        '  whoami      — Executive summary & current ventures',
        '  ventures    — OmniChannel AI (aisoln.biz / omnivoice.chat) & KoomAI',
        '  worlds      — Interactive portfolio worlds (macos, 3d, hacker, pptx)',
        '  governance  — AI/Data Governance, SLOs, Databricks Unity & CyberSecurity',
        '  xops        — DevOps, MLOps, BigData, DataOps, FinOps & AIOps stack',
        '  koom        — KoomAI Electron + Chrome MV3 + Next.js + AWS CloudFront stack',
        '  icpc        — Competitive programming & hackathon record',
        '  resume      — Open 1-Page Visual Resume PDF',
        '  contact     — Email, GitHub, X/Twitter, LinkedIn & Calendly',
        '  chess       — Replay Grandmaster Chess Knight animation',
        '  clear       — Clear terminal screen'
      ],
      neofetch: [
        '     kishor@macbook-pro.local',
        '  ──────────────────────────────',
        '  Role     : Principal AI Systems Architect, AI FDE & Founder',
        '  Company  : OmniChannel AI Solutions Ltd (aisoln.biz)',
        '  Products : omnivoice.chat (10 paid) · koom.kishor.tech (31 users, ~$500)',
        '  Core     : Voice AI (<500ms) · Hybrid RAG · Databricks Unity · NeMo Guardrails',
        '  SLO      : 99.99% K8s Availability · <35ms Semantic Cache · 34–68% FinOps Savings',
        '  Algo     : ICPC Regionalist · Codeforces Blue (232) · Meta Hacker Cup R3'
      ],
      whoami: [
        'Kishor Kumar Paroi — Principal AI Systems Architect, AI FDE & Founder',
        '• Founder @ OmniChannel AI Solutions Ltd (https://aisoln.biz)',
        '• Flagship SaaS: https://omnivoice.chat (10 paid business users, <500ms Voice AI)',
        '• Ex-FDE @ phi0.ai (Europe) | Samsung AI Core | Senior Full Stack @ kepi.ai (3y 9m)',
        '• B.Sc. CSE @ RUET (3.25/4.00, Rank 483rd) | ICPC Regionalist | CF Blue (Rank 232)'
      ],
      ventures: [
        '1. OmniChannel AI Solutions Ltd (https://aisoln.biz)',
        '   Product: https://omnivoice.chat — 10 paid users | Vapi + Deepgram + FastAPI + Cartesia',
        '2. KoomAI (https://koom.kishor.tech)',
        '   31 active users | ~$500 earned | 1,000+ video minutes',
        '   Stack: Electron.js + Chrome MV3 Extension + Next.js + AWS CI/CD + CloudFront CDN'
      ],
      worlds: [
        'Interactive Portfolio Worlds:',
        '• macOS Desktop OS   : https://macos.kishor.tech',
        '• 3D Interactive     : https://3d.kishor.tech',
        '• Hacker Terminal    : https://hacker.kishor.tech',
        '• Executive PPTX     : https://pptx.kishor.tech',
        '• 34+ Certificates   : https://certificate.kishor.tech'
      ],
      koom: [
        'KoomAI Architecture (https://koom.kishor.tech):',
        '• Desktop: Electron.js native recorder with NVENC hardware encoding (-45% CPU)',
        '• Browser: Chrome Manifest V3 extension for instant tab/screen capture',
        '• Web & API: Next.js full-stack workspace + Express API + Stripe checkout',
        '• Cloud: AWS CI/CD pipelines + S3 + CloudFront global edge CDN (<120ms WebRTC)',
        '• Traction: 31 users, ~$500 earned, 1,000+ recorded minutes'
      ],
      governance: [
        'Enterprise Governance, Security & SLO Standards:',
        '• SLOs: 99.99% K8s availability | <480ms Voice P95 | <35ms Semantic Cache | RPO <60s',
        '• Databricks & Lakehouse: Unity Catalog row/column RBAC, Databricks AI Gateway, Iceberg & Delta',
        '• Cyber & AI Security: NeMo Guardrails (95%+ PyRIT block), BotShield WAF, Istio mTLS, KMS, FastMCP HITL'
      ],
      xops: [
        'Full-Lifecycle XOps & Microservices:',
        '• DevOps/Cloud: AWS, GCP, Azure, Kubernetes (EKS/GKE/K3s), Terraform, ArgoCD, Jenkins, Trivy',
        '• DataOps/BigData: PySpark, Snowflake, BigQuery, Apache Beam/Dataflow, dbt SCD-2, Debezium CDC',
        '• MLOps/FinOps/AIOps: MLflow, Feast (<5ms), vLLM Multi-LoRA (-68% GPU), OpenTelemetry, Prometheus'
      ],
      icpc: [
        'Algorithms & Hackathons:',
        '• ICPC Regionalist | Codeforces Blue (Rank 232 Div-2) | 5★ CodeChef',
        '• Meta Hacker Cup Round 3 | 17th IUPC | 2,000+ DSA problems solved',
        '• 1st Place Technobeast AI Agents Hackathon | 7th Place AI Security Hackathon'
      ],
      contact: [
        'Direct Channels:',
        '• Email    : kishor.ruet.cse@gmail.com',
        '• GitHub   : https://github.com/KishorKumarParoi',
        '• X/Twitter: https://x.com/Mr_paroi',
        '• LinkedIn : https://linkedin.com/in/kishor-kumar-paroi-b06344166',
        '• Call     : https://calendly.com/kishor-ruet-cse/15min'
      ]
    };

    var cmdNames = Object.keys(commands).concat(['resume', 'chess', 'clear']);
    var history = ['whoami'];
    var histIdx = history.length;
    var currentMatch = '';

    function syncGhost() {
      var val = input.value;
      var lower = val.trim().toLowerCase();
      currentMatch = '';
      if (lower && val === lower) {
        for (var i = 0; i < cmdNames.length; i++) {
          if (cmdNames[i].indexOf(lower) === 0 && cmdNames[i] !== lower) {
            currentMatch = cmdNames[i];
            break;
          }
        }
      }
      if (ghost) ghost.textContent = currentMatch ? currentMatch : '';
      if (tabHint) tabHint.classList.toggle('is-visible', Boolean(currentMatch));
    }

    input.addEventListener('focus', function () {
      if (win) win.classList.add('is-focused');
      if (shell) shell.classList.add('is-active');
    });

    input.addEventListener('blur', function () {
      if (win) win.classList.remove('is-focused');
      if (shell) shell.classList.remove('is-active');
    });

    input.addEventListener('input', syncGhost);

    input.addEventListener('keydown', function (e) {
      if ((e.key === 'Tab' || e.key === 'ArrowRight') && currentMatch) {
        if (e.key === 'Tab' || input.selectionStart === input.value.length) {
          e.preventDefault();
          input.value = currentMatch;
          syncGhost();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (histIdx > 0) {
          histIdx--;
          input.value = history[histIdx] || '';
          syncGhost();
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx < history.length - 1) {
          histIdx++;
          input.value = history[histIdx] || '';
        } else {
          histIdx = history.length;
          input.value = '';
        }
        syncGhost();
      }
    });

    out.addEventListener('click', function () {
      if (!window.getSelection || !window.getSelection().toString()) {
        input.focus();
      }
    });

    function appendLines(lines, cls) {
      var created = [];
      lines.forEach(function (text) {
        var div = document.createElement('div');
        div.className = 'term-line' + (cls ? ' ' + cls : '');
        div.textContent = text;
        out.appendChild(div);
        created.push(div);
      });
      out.scrollTop = out.scrollHeight;
      if (!reducedMotion && window.gsap && created.length) {
        window.gsap.fromTo(
          created,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    }

    function runCommand(raw) {
      var cmd = (raw || '').trim().toLowerCase();
      if (!cmd) return;
      history.push(cmd);
      histIdx = history.length;

      appendLines(['kishor@macbook-pro ~/systems git:(main) ❯ ' + raw], 'term-prompt-echo');

      if (cmd === 'clear') {
        out.innerHTML = '';
        return;
      }
      if (cmd === 'resume') {
        appendLines(['✓ Opening /resume.pdf in a new tab...'], 'term-ok');
        window.open('/resume.pdf', '_blank', 'noopener');
        return;
      }
      if (cmd === 'chess') {
        appendLines(['♞ Launching Grandmaster Chess Knight tactic...'], 'term-ok');
        playChessOpening(true);
        return;
      }

      var reply = commands[cmd];
      if (reply) {
        appendLines(reply, cmd === 'neofetch' ? 'term-accent' : 'term-res');
      } else {
        appendLines(['zsh: command not found: ' + cmd + ' (type "help" or press Tab to autocomplete)'], 'term-warn');
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value;
      input.value = '';
      syncGhost();
      runCommand(val);
    });

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        if (!reducedMotion && window.gsap) {
          window.gsap.fromTo(chip, { scale: 0.92 }, { scale: 1, duration: 0.28, ease: 'back.out(2.2)', clearProps: 'transform' });
        }
        runCommand(chip.getAttribute('data-term-cmd'));
      });
    });
  })();

  // 11. Floating Calm AI Concierge & Direct Contact Chatbot
  (function initConciergeChat() {
    var fab = document.getElementById('chat-fab');
    var panel = document.getElementById('chat-panel');
    var closeBtn = document.getElementById('chat-close');
    var log = document.getElementById('chat-log');
    var form = document.getElementById('chat-form');
    var input = document.getElementById('chat-input');
    var prompts = document.querySelectorAll('[data-chat-q]');
    if (!fab || !panel || !log || !form || !input) return;

    function toggleChat(open) {
      var willOpen = typeof open === 'boolean' ? open : panel.hidden;
      panel.hidden = !willOpen;
      fab.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) setTimeout(function () { input.focus(); }, 60);
    }

    fab.addEventListener('click', function () { toggleChat(); });
    if (closeBtn) closeBtn.addEventListener('click', function () { toggleChat(false); });

    function addBubble(text, role, extraHtml) {
      var div = document.createElement('div');
      div.className = 'chat-msg chat-' + role;
      div.textContent = text;
      if (extraHtml) {
        var actions = document.createElement('div');
        actions.className = 'chat-inline-actions';
        actions.innerHTML = extraHtml;
        div.appendChild(actions);
      }
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    }

    function answerFor(q) {
      var s = q.toLowerCase();
      if (s.indexOf('20s') !== -1 || s.indexOf('summary') !== -1 || s.indexOf('who') !== -1) {
        return {
          text: 'Kishor is a Principal AI Systems Architect, FDE & Founder (4+ yrs). He founded OmniChannel AI Solutions Ltd (aisoln.biz — omnivoice.chat has 10 paid users) and KoomAI (31 users, ~$500 earned, 1,000+ mins), and engineered production AI/data systems at phi0.ai, Samsung AI Core, and kepi.ai.',
          html: '<a href="/resume.pdf" target="_blank" rel="noopener">1-Page Resume ↗</a><a href="https://calendly.com/kishor-ruet-cse/15min" target="_blank" rel="noopener">Book 15m Call ↗</a>'
        };
      }
      if (s.indexOf('koom') !== -1 || s.indexOf('omni') !== -1 || s.indexOf('voice') !== -1) {
        return {
          text: 'OmniVoice.chat serves 10 paid users on sub-500ms Voice AI (Vapi + Deepgram + FastAPI + Cartesia + Postgres). KoomAI combines an Electron.js NVENC desktop app, Chrome MV3 extension, Next.js full-stack app, AWS CI/CD, and CloudFront CDN (31 users, ~$500 revenue, 1,000+ mins).',
          html: '<a href="https://omnivoice.chat" target="_blank" rel="noopener">omnivoice.chat ↗</a><a href="https://koom.kishor.tech" target="_blank" rel="noopener">koom.kishor.tech ↗</a>'
        };
      }
      if (s.indexOf('databricks') !== -1 || s.indexOf('governance') !== -1 || s.indexOf('security') !== -1 || s.indexOf('rag') !== -1) {
        return {
          text: 'Governance & Security stack: Databricks Unity Catalog RBAC & AI Gateway routing, Delta/Iceberg lakehouses, Hybrid RAG (<35ms cache, -46% hallucinations), NVIDIA NeMo Guardrails (95%+ PyRIT block), Istio mTLS, KMS, and 99.99% Kubernetes SLOs.',
          html: '<a href="https://github.com/KishorKumarParoi/AI_Security_Production_App" target="_blank" rel="noopener">AI Security Repo ↗</a><a href="https://certificate.kishor.tech" target="_blank" rel="noopener">34 Certificates ↗</a>'
        };
      }
      if (s.indexOf('hire') !== -1 || s.indexOf('contact') !== -1 || s.indexOf('email') !== -1 || s.indexOf('contract') !== -1) {
        return {
          text: 'Available for Senior/Staff AI Architect, FDE & Big Data roles, plus freelance milestones, RAG/Security consulting, and B2B automation via aisoln.biz. Click below to email directly or schedule a 15-minute call:',
          html: '<a href="mailto:kishor.ruet.cse@gmail.com?subject=Opportunity%20via%20kishor.tech%20Concierge">Email Kishor ↗</a><a href="https://calendly.com/kishor-ruet-cse/15min" target="_blank" rel="noopener">15m Calendly ↗</a><a href="https://x.com/Mr_paroi" target="_blank" rel="noopener">DM on X ↗</a>'
        };
      }
      return {
        text: 'Great question — I can share details on Kishor’s Voice AI ventures (omnivoice.chat, KoomAI), Databricks/Unity Governance & Hybrid RAG, or connect you directly via email/Calendly.',
        html: '<a href="mailto:kishor.ruet.cse@gmail.com?subject=' + encodeURIComponent('Message from kishor.tech: ' + q.slice(0, 60)) + '">Send as Direct Email ↗</a><a href="https://github.com/KishorKumarParoi" target="_blank" rel="noopener">GitHub ↗</a>'
      };
    }

    function handleAsk(question) {
      var clean = (question || '').trim();
      if (!clean) return;
      addBubble(clean, 'user');
      setTimeout(function () {
        var res = answerFor(clean);
        addBubble(res.text, 'bot', res.html);
      }, 180);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value;
      input.value = '';
      handleAsk(val);
    });

    prompts.forEach(function (p) {
      p.addEventListener('click', function () {
        handleAsk(p.getAttribute('data-chat-q'));
      });
    });
  })();

  // 12. Lightweight Apple MacBook Light-Mode GSAP + ScrollTrigger Choreography
  (function initAppleGsapMotion() {
    if (reducedMotion || typeof window.gsap === 'undefined') return;
    var gsap = window.gsap;
    var hasST = typeof window.ScrollTrigger !== 'undefined';
    if (hasST) gsap.registerPlugin(window.ScrollTrigger);

    // A. Crisp Apple-style Hero Entrance Cascade (non-blocking, clearProps preserves hover/flip)
    var heroTargets = document.querySelectorAll('.hero-eyebrow, .hero-title, .hero-lead, .worlds-quick-strip, .hero-card');
    if (heroTargets.length) {
      gsap.from(heroTargets, {
        y: 16,
        opacity: 0,
        duration: 0.62,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    // B. Gentle Scroll-Scrubbed Parallax on Luminous Light-Mode Orbs & Blueprint Arcs
    if (hasST) {
      var parallaxMap = [
        { sel: '.orb-lilac', y: -42, x: 18 },
        { sel: '.orb-mint', y: 36, x: -20 },
        { sel: '.orb-sky', y: -28, x: -14 },
        { sel: '.orb-champagne', y: 30, x: 16 },
        { sel: '.hero-blueprint-arcs', y: -24, x: 0 }
      ];
      parallaxMap.forEach(function (item) {
        var el = document.querySelector(item.sel);
        if (!el) return;
        gsap.to(el, {
          y: item.y,
          x: item.x,
          ease: 'none',
          scrollTrigger: {
            trigger: '#overview',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      });

      // C. Lightweight ScrollTrigger Batch Stagger for Cards & Terminal Window
      var batchSelectors = '.gov-metric-card, .exp-card, .flashcard, .hire-card, .eco-card, .mac-terminal';
      var batchEls = document.querySelectorAll(batchSelectors);
      if (batchEls.length) {
        window.ScrollTrigger.batch(batchEls, {
          start: 'top 90%',
          once: true,
          onEnter: function (batch) {
            gsap.fromTo(
              batch,
              { y: 18, opacity: 0.01 },
              {
                y: 0,
                opacity: 1,
                duration: 0.52,
                stagger: 0.055,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform,opacity'
              }
            );
          }
        });
      }
    }

    // D. Tactile Apple Magnetic Spring on World Pills & Terminal Run CTA (desktop fine pointer only)
    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.world-pill, .btn-term-run').forEach(function (el) {
        var xTo = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3.out' });
        var yTo = gsap.quickTo(el, 'y', { duration: 0.28, ease: 'power3.out' });
        el.addEventListener('mousemove', function (e) {
          var r = el.getBoundingClientRect();
          var dx = ((e.clientX - r.left) / r.width - 0.5) * 7;
          var dy = ((e.clientY - r.top) / r.height - 0.5) * 5;
          xTo(dx);
          yTo(dy);
        }, { passive: true });
        el.addEventListener('mouseleave', function () {
          xTo(0);
          yTo(0);
        });
      });
    }
  })();

  // 13. Twig-Inspired 6-Scene Warm Silk-Linen Portfolio Intro Engine (Scroll-Aware Auto-Pause)
  (function initPortfolioCinematicIntro() {
    var frame = document.getElementById('kkp-film-frame');
    if (!frame) return;
    var scenes = Array.prototype.slice.call(frame.querySelectorAll('.kkp-scene'));
    var dots = Array.prototype.slice.call(frame.querySelectorAll('.kkp-fc-dot'));
    var playBtn = document.getElementById('kkp-fc-play');
    var replayBtn = document.getElementById('kkp-fc-replay');
    var cinemaTopBtn = document.getElementById('kkp-cinema-toggle');
    var cinemaBarBtn = document.getElementById('kkp-fc-cinema');
    var typedEl = document.getElementById('kkp-s1-typed');
    var toastEl = document.getElementById('kkp-s1-toast');

    if (!scenes.length) return;
    var current = 0;
    var playing = !reducedMotion;
    var inView = true;
    var timer = null;
    var typeTimer = null;
    var durations = [5200, 4800, 4400, 3500, 4800, 5400];

    function runScene1Typing() {
      if (!typedEl) return;
      clearInterval(typeTimer);
      var full = 'ship production voice ai, governed rag & 99.99% cloud systems.';
      if (reducedMotion) {
        typedEl.textContent = full;
        if (toastEl) toastEl.style.opacity = '1';
        return;
      }
      var i = 0;
      typedEl.textContent = '';
      if (toastEl) toastEl.style.opacity = '0';
      typeTimer = setInterval(function () {
        i++;
        typedEl.textContent = full.slice(0, i);
        if (i >= full.length) {
          clearInterval(typeTimer);
          if (toastEl) toastEl.style.opacity = '1';
        }
      }, 38);
    }

    function animateScene(idx) {
      var el = scenes[idx];
      if (!el) return;
      if (idx === 0) runScene1Typing();
      if (idx === 2) {
        var pills = el.querySelectorAll('.kkp-chore-pill');
        pills.forEach(function (p, n) {
          p.classList.remove('is-struck');
          setTimeout(function () { p.classList.add('is-struck'); }, reducedMotion ? 0 : 280 + n * 210);
        });
      }
      if (!reducedMotion && window.gsap) {
        window.gsap.fromTo(
          el.children,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }

    function scheduleNext() {
      clearTimeout(timer);
      if (playing && inView) {
        timer = setTimeout(function () { showScene(current + 1); }, durations[current] || 4600);
      }
    }

    function showScene(idx) {
      clearTimeout(timer);
      current = (idx + scenes.length) % scenes.length;
      scenes.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
      dots.forEach(function (d, i) { d.classList.toggle('is-cur', i === current); });
      animateScene(current);
      scheduleNext();
    }

    if (playBtn) {
      playBtn.textContent = playing ? 'Pause' : 'Play';
      playBtn.addEventListener('click', function () {
        playing = !playing;
        playBtn.textContent = playing ? 'Pause' : 'Play';
        if (playing) scheduleNext();
        else clearTimeout(timer);
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        playing = true;
        if (playBtn) playBtn.textContent = 'Pause';
        showScene(0);
      });
    }

    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        showScene(Number(d.getAttribute('data-kkp-jump')) || 0);
      });
    });

    function toggleCinema() {
      document.body.classList.toggle('kkp-is-cinema');
      var on = document.body.classList.contains('kkp-is-cinema');
      if (cinemaBarBtn) cinemaBarBtn.textContent = on ? 'Exit Cinema' : 'Cinema';
    }

    if (cinemaTopBtn) cinemaTopBtn.addEventListener('click', toggleCinema);
    if (cinemaBarBtn) cinemaBarBtn.addEventListener('click', toggleCinema);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('kkp-is-cinema')) toggleCinema();
    });

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        inView = entries[0] && entries[0].isIntersecting;
        if (inView && playing) scheduleNext();
        else clearTimeout(timer);
      }, { threshold: 0.15 });
      obs.observe(frame);
    }

    showScene(0);
  })();
})();
