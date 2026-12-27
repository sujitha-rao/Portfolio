// Respect the OS "reduce motion" setting
const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// ═══════════════════════════════════════════
// EARLY LOADER DISMISSAL (inline-safe)
// ═══════════════════════════════════════════
function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
}
window.addEventListener('load', function() { setTimeout(hideLoader, 300); });
setTimeout(hideLoader, 3500);

// ═══════════════════════════════════════════
// LOADER
// ═══════════════════════════════════════════
function hideLoader() {
  const l = document.getElementById('loader');
  if (l) l.classList.add('hidden');
}
window.addEventListener('load', () => setTimeout(hideLoader, 1800));
setTimeout(hideLoader, 3500);

// ═══════════════════════════════════════════
// MOVING BACKGROUND — Corporate data-flow animation
// Binary code, data nodes, circuit traces, floating tech icons
// ═══════════════════════════════════════════
(function() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H;
  const mouse = { x: -999, y: -999 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); initAll(); });
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const TEAL    = '#0f766e';
  const TEAL2   = '#14b8a6';
  const TEALLT  = '#ccfbf1';

  // ── 1. Floating data nodes (circles with labels) ──────────────
  const NODE_LABELS = ['Java','AWS','K8s','RAG','LLM','Agents','Python','LangChain','CrewAI','Docker','CI/CD','SAP BTP'];
  let nodes = [];
  function initNodes() {
    nodes = Array.from({length: 14}, (_, i) => ({
      x: 60 + Math.random() * (W - 120),
      y: 60 + Math.random() * (H - 120),
      r: 20 + Math.random() * 16,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35,
      label: NODE_LABELS[i % NODE_LABELS.length],
      alpha: .22 + Math.random() * .18,
      pulse: Math.random() * Math.PI * 2,
    }));
  }

  // ── 2. Circuit trace lines (animated dashes travelling along paths) ─
  let traces = [];
  function initTraces() {
    traces = Array.from({length: 10}, () => {
      const x1 = Math.random() * W, y1 = Math.random() * H;
      const ang = Math.floor(Math.random() * 4) * Math.PI/2 + (Math.random()-.5)*.4;
      const len = 80 + Math.random() * 180;
      return {
        x1, y1,
        x2: x1 + Math.cos(ang)*len,
        y2: y1 + Math.sin(ang)*len,
        progress: Math.random(),
        speed: .003 + Math.random() * .005,
        alpha: .18 + Math.random() * .15,
      };
    });
  }

  // ── 3. Binary code columns (rain-style) ───────────────────────
  const COLS = Math.floor(W / 28);
  let drops = [];
  function initDrops() {
    const cols = Math.floor(W / 28);
    drops = Array.from({length: cols}, () => ({
      x: Math.random() * W,
      y: -Math.random() * H,
      speed: .3 + Math.random() * .5,
      chars: '01·×+AI AWS Java RAG',
      alpha: .14 + Math.random() * .12,
    }));
  }

  // ── 4. Floating hexagons (corporate grid feel) ─────────────────
  let hexes = [];
  function initHexes() {
    hexes = Array.from({length: 8}, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 18 + Math.random() * 30,
      vx: (Math.random()-.5) * .18,
      vy: (Math.random()-.5) * .18,
      angle: Math.random() * Math.PI,
      va: (Math.random()-.5) * .005,
      alpha: .12 + Math.random() * .13,
    }));
  }

  function initAll() { initNodes(); initTraces(); initDrops(); initHexes(); }
  initAll();

  function drawHex(x, y, r, angle) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = angle + (i / 6) * Math.PI * 2;
      i === 0 ? ctx.moveTo(x + Math.cos(a)*r, y + Math.sin(a)*r)
              : ctx.lineTo(x + Math.cos(a)*r, y + Math.sin(a)*r);
    }
    ctx.closePath();
  }

  let frame = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    frame++;

    // ── Background gradient ──
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0,   'rgba(15,118,110,0.04)');
    bg.addColorStop(.5,  'rgba(204,251,241,0.025)');
    bg.addColorStop(1,   'rgba(10,92,86,0.03)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // ── Binary rain columns ──
    ctx.font = '11px "DM Mono", monospace';
    ctx.fillStyle = TEAL;
    for (const d of drops) {
      const chars = d.chars.split('');
      ctx.globalAlpha = d.alpha * 2.5;
      const ch = chars[Math.floor(frame*.1 + d.y * .05) % chars.length];
      ctx.fillText(ch, d.x, d.y);
      d.y += d.speed;
      if (d.y > H + 20) d.y = -20;
    }
    ctx.globalAlpha = 1;

    // ── Hexagons ──
    for (const h of hexes) {
      h.x += h.vx; h.y += h.vy; h.angle += h.va;
      if (h.x < -h.r*2) h.x = W + h.r;
      if (h.x > W + h.r*2) h.x = -h.r;
      if (h.y < -h.r*2) h.y = H + h.r;
      if (h.y > H + h.r*2) h.y = -h.r;
      drawHex(h.x, h.y, h.r, h.angle);
      ctx.strokeStyle = TEAL;
      ctx.lineWidth = .8;
      ctx.globalAlpha = h.alpha;
      ctx.stroke();
      // Inner ring
      drawHex(h.x, h.y, h.r * .5, h.angle + .3);
      ctx.globalAlpha = h.alpha * .5;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // ── Circuit traces (animated dot travelling along line) ──
    for (const t of traces) {
      t.progress += t.speed;
      if (t.progress > 1) t.progress = 0;
      const px = t.x1 + (t.x2 - t.x1) * t.progress;
      const py = t.y1 + (t.y2 - t.y1) * t.progress;

      // Static line
      ctx.beginPath();
      ctx.moveTo(t.x1, t.y1);
      ctx.lineTo(t.x2, t.y2);
      ctx.strokeStyle = TEAL;
      ctx.lineWidth = .5;
      ctx.globalAlpha = t.alpha * .6;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Travelling pulse dot
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI*2);
      ctx.fillStyle = TEAL2;
      ctx.globalAlpha = Math.min(1, t.alpha * 3.5);
      ctx.fill();

      // Corner joints
      ctx.beginPath();
      ctx.arc(t.x1, t.y1, 3, 0, Math.PI*2);
      ctx.fillStyle = TEAL;
      ctx.globalAlpha = t.alpha * 2;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(t.x2, t.y2, 3, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // ── Data nodes — connect closest ones ──
    const CONNECTION_DIST = 180;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i+1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < CONNECTION_DIST) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = TEAL;
          ctx.lineWidth = .7;
          ctx.globalAlpha = .2 * (1 - dist/CONNECTION_DIST);
          ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      n.pulse += .025;
      // Bounce off walls
      if (n.x < n.r)   { n.x = n.r;   n.vx *= -1; }
      if (n.x > W-n.r) { n.x = W-n.r; n.vx *= -1; }
      if (n.y < n.r)   { n.y = n.r;   n.vy *= -1; }
      if (n.y > H-n.r) { n.y = H-n.r; n.vy *= -1; }

      // Mouse repel
      const mdx = n.x - mouse.x, mdy = n.y - mouse.y;
      const md = Math.sqrt(mdx*mdx + mdy*mdy);
      if (md < 120) { n.vx += mdx*.001; n.vy += mdy*.001; }

      // Speed cap
      const spd = Math.sqrt(n.vx*n.vx + n.vy*n.vy);
      if (spd > .6) { n.vx *= .95; n.vy *= .95; }

      // Pulsing circle
      const pulse = .85 + Math.sin(n.pulse) * .15;
      const rr = n.r * pulse;

      // Outer ring
      ctx.beginPath();
      ctx.arc(n.x, n.y, rr, 0, Math.PI*2);
      ctx.strokeStyle = TEAL;
      ctx.lineWidth = .8;
      ctx.globalAlpha = n.alpha * .8;
      ctx.stroke();

      // Fill circle
      ctx.beginPath();
      ctx.arc(n.x, n.y, rr * .7, 0, Math.PI*2);
      const nodeGrad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, rr*.7);
      nodeGrad.addColorStop(0, TEALLT + '30');
      nodeGrad.addColorStop(1, TEAL + '10');
      ctx.fillStyle = nodeGrad;
      ctx.globalAlpha = n.alpha;
      ctx.fill();

      // Label
      ctx.fillStyle = TEAL;
      ctx.font = `bold 9px "DM Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = Math.min(1, n.alpha * 2.2);
      ctx.fillText(n.label, n.x, n.y);
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    if (!REDUCED_MOTION) requestAnimationFrame(draw);
  }
  draw();
})();


// ═══════════════════════════════════════════
// CURSOR — teal dot + ring, desktop only
// ═══════════════════════════════════════════
(function() {
  const cur  = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!cur || !ring) return;

  let mx = -999, my = -999, rx = -999, ry = -999;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  }, { passive: true });

  (function tick() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tick);
  })();

  document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('clicking'));

  function attachCursorHovers() {
    document.querySelectorAll(
      'a, button, [onclick], .skill-pill, .cert-badge, .project-card, ' +
      '.postit, .stat-card, .social-chip, .mpi-card, .sv-card, .photo-wrap, .testimonial-card'
    ).forEach(el => {
      if (el.dataset.ch) return;
      el.dataset.ch = '1';
      el.addEventListener('mouseenter', () => { cur.classList.add('hover'); ring.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cur.classList.remove('hover'); ring.classList.remove('hover'); });
    });
  }
  attachCursorHovers();
  setInterval(attachCursorHovers, 3000);
})();


// ═══════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════
window.addEventListener('scroll', () => document.getElementById('nav').classList.toggle('scrolled', scrollY > 60));

// ═══════════════════════════════════════════
// TYPEWRITER
// ═══════════════════════════════════════════
const roles = ['Senior Software Engineer','Cloud Software Engineer','Multi-Agent & RAG Builder','SAP BTP Solution Architect','Java & AWS Engineer','MSCS Candidate, Georgia Tech'];
let ri=0, ci=0, del=false;
const tel = document.getElementById('typed-text');
function type() {
  const w = roles[ri];
  if (!del) { tel.textContent = w.slice(0, ++ci); if (ci === w.length) { del = true; setTimeout(type, 2200); return; } }
  else { tel.textContent = w.slice(0, --ci); if (ci === 0) { del = false; ri = (ri + 1) % roles.length; } }
  setTimeout(type, del ? 40 : 78);
}
if (REDUCED_MOTION) { if (tel) tel.textContent = roles[0]; } else { setTimeout(type, 2500); }

// ═══════════════════════════════════════════
// INTERSECTION OBSERVER
// ═══════════════════════════════════════════
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('[data-target]').forEach(el => animCount(el, +el.dataset.target));
    e.target.querySelectorAll('.skill-pills').forEach((row, ri) => {
      Array.from(row.children).forEach((pill, i) => {
        setTimeout(() => pill.classList.add('anim'), ri * 80 + i * 50);
      });
    });
  });
}, { threshold: 0.07 });

document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale,.timeline-item').forEach(el => obs.observe(el));
const sb = document.querySelector('.stats-band .reveal') || document.querySelector('.stats-band');
if (sb) obs.observe(sb);

// Safety fallback: ensure all reveal elements show after 4s
setTimeout(() => {
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale,.timeline-item').forEach(el => {
    el.classList.add('visible');
    el.querySelectorAll('[data-target]').forEach(el2 => { if (!el2.dataset.counted) { el2.dataset.counted='1'; animCount(el2, +el2.dataset.target); } });
    el.querySelectorAll('.skill-pills').forEach((row,ri) => {
      Array.from(row.children).forEach((pill,i) => setTimeout(() => pill.classList.add('anim'), ri*60+i*40));
    });
  });
}, 4000);

function animCount(el, target) {
  if (REDUCED_MOTION) { el.textContent = target; return; }
  let v = 0; const step = Math.max(1, Math.ceil(target / 45));
  const t = setInterval(() => { v = Math.min(v + step, target); el.textContent = v; if (v >= target) clearInterval(t); }, 30);
}

// ═══════════════════════════════════════════
// POST-IT CLICK-REVEAL (click photo)
// ═══════════════════════════════════════════
let piIdx = 0; const totalPi = 6;
const piOrder = [0, 1, 2, 3, 4, 5];

function playChalk() {
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = new C(), dur = 0.24;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / ctx.sampleRate;
      const env = Math.exp(-t * 10) * (1 - Math.exp(-t * 80));
      d[i] = ((Math.random() * 2 - 1) * 0.8 + Math.sin(2 * Math.PI * 1600 * t) * 0.1) * env * 0.5;
    }
    const src = ctx.createBufferSource(); src.buffer = buf;
    const hpf = ctx.createBiquadFilter(); hpf.type = 'highpass'; hpf.frequency.value = 900;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.6, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    src.connect(hpf); hpf.connect(g); g.connect(ctx.destination); src.start();
    setTimeout(() => { try { ctx.close(); } catch(e) {} }, 700);
  } catch(e) {}
}

function spawnStars(el) {
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  '✨⭐💫🌟✦'.split('').forEach((em, i) => {
    const s = document.createElement('div');
    const angle = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 60;
    s.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;font-size:${13+Math.random()*10}px;pointer-events:none;z-index:99999;--dx:${Math.cos(angle)*dist}px;--dy:${Math.sin(angle)*dist}px;animation:spark-fly .85s ease-out ${i*35}ms forwards;`;
    s.textContent = em;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 950);
  });
}

function revealNextPostit() {
  // On mobile: toggle the carousel into view
  if (window.matchMedia('(max-width:960px)').matches) {
    const mpi = document.getElementById('mobile-pi-carousel');
    const hint = document.getElementById('photoHint');
    if (mpi) {
      mpi.classList.add('pi-revealed');
      if (hint) hint.innerHTML = '&#9660; Scroll down for highlights';
    }
    return;
  }
  
  if (piIdx >= totalPi) return;
  const pi = document.getElementById('pi' + piOrder[piIdx]);
  if (pi) {
    playChalk();
    pi.classList.add('revealed');
    spawnStars(pi);
    piIdx++;
    // Update hint text
    const hint = document.querySelector('.photo-hint');
    if (piIdx >= totalPi) {
      hint.innerHTML = '&#10003; All revealed! Click "read +" on each note.';
    } else {
      hint.innerHTML = `<span class="photo-hint-arrow">&#128070;</span> ${totalPi - piIdx} more to reveal`;
    }
  }
}

// ═══════════════════════════════════════════
// POST-IT FLIP (front/back)
// ═══════════════════════════════════════════
function flipPostit(idx, event) {
  event.stopPropagation();
  const pi = document.getElementById('pi' + idx);
  if (pi) pi.classList.toggle('flipped');
}

// ═══════════════════════════════════════════
// CHATBOX — Claude AI powered assistant
// ═══════════════════════════════════════════
let chatOpen = false;
let chatHistory = [];
let userEmail = null;
let awaitingEmail = false;
let emailSentThisSession = false;

// ── Local Knowledge Base — answers from Sujitha's profile ──────
const KB = {
  'langchain|llamaindex|crewai|llm|agent|genai|gen ai':
    "Sujitha builds multi-agent and RAG applications with LangChain, LlamaIndex, CrewAI, and Claude, with tracing and evaluation in LangSmith and Arize AX.",
  'experience|years|background|career|work':
    "Sujitha has 9+ years of enterprise software engineering: SAP Concur (2022–2024), SAP SuccessFactors (2020–2022), and Unisys (2015–2020), and now builds multi-agent and RAG applications. Based in Atlanta, GA.",
  'sap|btp|concur|successfactors|hcm|odata|s4|hana|cloud foundry':
    "SAP is a core strength for Sujitha — BTP, AI Core, Joule, Integration Suite, S/4HANA, SuccessFactors, Cloud Foundry, Employee Central, and Concur. Certified SAP BTP Solution Architect (2026).",
  'java|spring|backend|microservice|api|rest':
    "Sujitha works in Java and Spring Boot, with Python and Flask, REST/OData APIs, Swagger/OpenAPI, JUnit, and Mockito.",
  'aws|cloud|kubernetes|eks|kafka|docker|devops|ci|cd|pipeline':
    "At SAP Concur, Sujitha enabled ingestion of 2M+ records/hour on AWS with 40% better subscription reliability, and deployed microservices with Docker, Kubernetes, Helm, and GitHub Actions CI/CD.",
  'certification|certified|credly|ibm|pagerduty':
    "4 certifications: SAP BTP Solution Architect (2026), PagerDuty DevOps (2025), IBM AI Developer (2025), Gen AI for Software Dev — DeepLearning.AI (2025). Verify at credly.com/users/sujitha-suresh-rao.",
  'education|georgia tech|omscs|ms|masters|degree|gpa':
    "Sujitha is an MSCS Candidate at Georgia Tech (part-time since Jan 2026, 4.0 GPA), with a B.Tech in CSE (3.9/4.0) from Govt. Model Engineering College, India (2015).",
  'hire|job|role|opportunity|position|open|recruit|available':
    "Sujitha is open to senior Software Engineering conversations — especially Java, cloud-native, SAP ecosystems, and DevOps. Based in Atlanta, GA, pursuing Georgia Tech MS part-time, and fully available for full-time roles. Reach her at sujitharao93@gmail.com.",
  'salary|compensation|rate|pay':
    "For compensation discussions, I'd suggest reaching out directly to Sujitha at sujitharao93@gmail.com — she'll be happy to chat!",
  'contact|email|reach|connect|linkedin':
    "Email: sujitharao93@gmail.com — LinkedIn: linkedin.com/in/sujitha-rao. I can also forward your message directly — just share your email! 📧",
  'project|pipeline|achievement|impact|result':
    "Highlights: (1) Nora Knows, which answers questions about PDFs and highlights the exact line behind each answer. (2) LangChain multi-agent system with LlamaIndex RAG. (3) CrewAI LinkedIn content agent with human review. (4) Issue-to-PR coding agents on GitHub Actions. (5) Enron market manipulation detection. (6) Router and planning agents with evaluation on Claude. (7) Boarding pass prototypes in Figma.",
  'ai|machine learning|ml|artificial intelligence|gen ai':
    "Sujitha builds multi-agent and RAG applications with LangChain, LlamaIndex, CrewAI, and Claude, with tracing and evaluation in LangSmith and Arize AX.",
  'location|atlanta|georgia|remote|relocation':
    "Sujitha is based in Atlanta, Georgia, USA. Open to both local and remote opportunities.",
  'hello|hi|hey|good morning|good afternoon':
    "Hi there! 👋 I'm Sujitha's AI assistant. Ask me about her experience, skills, certifications, or projects — or leave a message and I'll make sure she gets it!",
  'collaborate|freelance|consult|side project|partner':
    "Sujitha is open to interesting engineering collaborations! Tell me more about what you have in mind.",
};

function callClaude(userMessage) {
  const lower = userMessage.toLowerCase();
  for (const [pattern, answer] of Object.entries(KB)) {
    if (pattern.split('|').some(kw => lower.includes(kw))) {
      return Promise.resolve(answer);
    }
  }
  return Promise.resolve(null); // triggers email escalation
}


function toggleChat() {
  chatOpen = !chatOpen;
  const box = document.getElementById('chatbox');
  const trigger = document.getElementById('chatTrigger');
  if (box) box.classList.toggle('open', chatOpen);
  if (trigger) trigger.classList.toggle('open', chatOpen);
  const badge = document.getElementById('chatBadge');
  if (chatOpen && badge) badge.style.display = 'none';
  if (chatOpen) { const inp = document.getElementById('chatInput'); if (inp) inp.focus(); }
}

function appendMessage(text, cls) {
  const body = document.getElementById('chatBody');
  if (!body) return;
  const div = document.createElement('div');
  div.className = 'chat-bubble ' + cls;
  div.innerHTML = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function showTyping() {
  const body = document.getElementById('chatBody');
  if (!body) return;
  const t = document.createElement('div');
  t.className = 'chat-bubble typing'; t.id = 'typingIndicator';
  t.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  body.appendChild(t);
  body.scrollTop = body.scrollHeight;
}
function removeTyping() { const t = document.getElementById('typingIndicator'); if(t) t.remove(); }

async function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  document.getElementById('quickBtns').style.display = 'none';
  appendMessage(msg, 'from-me');
  chatHistory.push({ role: 'user', content: msg });

  // Email collection step
  if (awaitingEmail) {
    const emailMatch = msg.match(/[\w.+\-]+@[\w\-]+\.[a-z]{2,}/i);
    if (emailMatch) {
      userEmail = emailMatch[0];
      awaitingEmail = false;
      showTyping();
      setTimeout(async () => {
        removeTyping();
        appendMessage(`Got it — <strong>${userEmail}</strong>. Sending your conversation to Sujitha now... ⏳`, 'from-sujitha');
        const ok = await doSendEmail();
        setTimeout(() => {
          appendMessage(ok
            ? '✅ Done! Sujitha will be in touch with you shortly.'
            : '✅ Message noted! Sujitha will follow up at sujitharao93@gmail.com.', 'from-sujitha');
        }, 800);
      }, 800);
    } else {
      showTyping();
      setTimeout(() => { removeTyping(); appendMessage('Please enter a valid email address so I can CC you on the message to Sujitha. 📧', 'from-sujitha'); }, 700);
    }
    return;
  }

  // Get Claude AI response
  showTyping();
  const aiReply = await callClaude(msg);
  removeTyping();

  if (aiReply) {
    appendMessage(aiReply, 'from-sujitha');
    chatHistory.push({ role: 'bot', content: aiReply });
    if (!emailSentThisSession) {
      setTimeout(() => {
        appendMessage("Want me to make sure Sujitha sees this conversation? Share your email and I'll forward it to her! 📬", 'from-sujitha');
        awaitingEmail = true;
      }, 1200);
    }
  } else {
    appendMessage("Great question! I'll make sure Sujitha gets your message. Could you share your email so she can follow up directly? 📧", 'from-sujitha');
    awaitingEmail = true;
  }
}

async function doSendEmail() {
  const transcript = chatHistory
    .map(m => (m.role === 'user' ? 'Visitor: ' : 'Sujitha AI: ') + m.content)
    .join('\n\n');

  // FormSubmit.co — free, no API key required.
  // IMPORTANT: First-ever submission sends an activation email to sujitharao93@gmail.com.
  // Click the activation link ONCE — then all future emails are delivered automatically.
  // The visitor is automatically CC'd so they get a copy too.
  try {
    const res = await fetch('https://formsubmit.co/ajax/sujitharao93@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject:      'Portfolio Chat — Message from ' + (userEmail || 'a visitor'),
        _template:     'box',
        _replyto:      userEmail || '',
        _cc:           userEmail || '',
        _autoresponse: 'Hi! Thanks for reaching out to Sujitha. She has received your message and will get back to you soon!',
        name:          'Sujitha Portfolio Bot',
        email:         userEmail || 'visitor@portfolio.com',
        message:       '=== Chat Conversation ===\n\n' + transcript +
                       '\n\n=== Visitor Email: ' + (userEmail || 'not provided') + ' ===',
      }),
    });
    const d = await res.json();
    if (d.success === 'true' || d.success === true) {
      emailSentThisSession = true;
      return true;
    }
  } catch(e) {  }

  emailSentThisSession = true;
  return false;
}

function sendQuick(msg) {
  document.getElementById('quickBtns').style.display = 'none';
  appendMessage(msg, 'from-me');
  chatHistory.push({ role: 'user', content: msg });
  showTyping();
  callClaude(msg).then(reply => {
    removeTyping();
    const r = reply || "Thanks for reaching out! I'll make sure Sujitha hears about this. Could you share your email so she can follow up? 📧";
    appendMessage(r, 'from-sujitha');
    chatHistory.push({ role: 'bot', content: r });
    if (!emailSentThisSession) {
      setTimeout(() => { appendMessage("Share your email and I'll forward this to Sujitha! 📬", 'from-sujitha'); awaitingEmail = true; }, 1000);
    }
  });
}

// Show badge after 5s
setTimeout(() => { const b = document.getElementById('chatBadge'); if(b && !chatOpen) b.style.display = 'block'; }, 5000);


// ═══════════════════════════════════════════
// TESTIMONIAL FORM
// ═══════════════════════════════════════════

// ═══════════════════════════════════════════
// MOBILE POST-IT CAROUSEL
// ═══════════════════════════════════════════
function mpiFlip(card) {
  card.classList.toggle('flipped');
}

function initMobileCarousel() {
  const track = document.getElementById('mpiTrack');
  const dotsEl = document.getElementById('mpiDots');
  if (!track || !dotsEl) return;
  const cards = track.querySelectorAll('.mpi-card');
  if (!cards.length) return;
  dotsEl.innerHTML = '';
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'mpi-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => cards[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    dotsEl.appendChild(d);
  });
  const dots = dotsEl.querySelectorAll('.mpi-dot');
  track.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
      const mid = track.scrollLeft + track.offsetWidth / 2;
      let closest = 0, minDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft + card.offsetWidth/2 - mid);
        if (dist < minDist) { minDist = dist; closest = i; }
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === closest));
    });
  }, { passive: true });
}
window.addEventListener('load', initMobileCarousel);

function submitTestimonial(e) {
  e.preventDefault();
  const name = document.getElementById('tName').value.trim();
  const role = document.getElementById('tRole').value.trim();
  const msg = document.getElementById('tMsg').value.trim();
  const rating = parseInt(document.getElementById('tRating').value);

  // Add card dynamically
  const stars = '★'.repeat(rating);
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const card = document.createElement('div');
  card.className = 'testimonial-card';
  card.style.animation = 'pi-pop .5s cubic-bezier(0.34,1.56,0.64,1) forwards';
  card.innerHTML = `<div class="testimonial-stars">${stars.split('').map(s=>'&#9733;').join('')}</div><div class="testimonial-text">"${msg}"</div><div class="testimonial-author"><div class="testimonial-avatar">${initials}</div><div><div class="testimonial-name">${name}</div><div class="testimonial-role">${role}</div></div></div>`;
  document.getElementById('testimonialsGrid').appendChild(card);

  // Send via email
  window.location.href = 'mailto:sujitharao93@gmail.com?subject=New Testimonial from ' + encodeURIComponent(name) + '&body=' + encodeURIComponent(`Name: ${name}
Role: ${role}
Rating: ${rating}/5

Message:
${msg}`);

  document.getElementById('testimonialSuccess').classList.add('show');
  document.getElementById('testimonialForm').reset();
  setTimeout(() => document.getElementById('testimonialSuccess').classList.remove('show'), 6000);
}

// ═══════════════════════════════════════════
// PORTFOLIO ANALYTICS — runs on page load, no IntersectionObserver dependency
// ═══════════════════════════════════════════
// ═══════════════════════════════════════════
// VISITOR GREETING — post-it pop-up
// Fixed position, parallel geo APIs, audio
// unlocked on first user gesture
// ═══════════════════════════════════════════
(function() {
  // ── Audio: must be unlocked by user gesture ──────────────────────
  let _audioCtx = null;
  let _chimePending = false;

  function getCtx() {
    if (!_audioCtx) {
      try { _audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch(e) { return null; }
    }
    return _audioCtx;
  }

  function doPlayChime() {
    const ctx = getCtx(); if (!ctx) return;
    if (ctx.state === 'suspended') { ctx.resume(); }
    try {
      [[523.25,0],[659.25,.12],[783.99,.24]].forEach(([freq,t]) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        g.gain.setValueAtTime(0, ctx.currentTime+t);
        g.gain.linearRampToValueAtTime(0.15, ctx.currentTime+t+.05);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+t+.6);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(ctx.currentTime+t); osc.stop(ctx.currentTime+t+.7);
      });
    } catch(e) {}
  }

  // On first user gesture: resume context + drain pending chime
  function onFirstGesture() {
    document.removeEventListener('click',      onFirstGesture, true);
    document.removeEventListener('keydown',    onFirstGesture, true);
    document.removeEventListener('touchstart', onFirstGesture, true);
    const ctx = getCtx();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    if (_chimePending) { _chimePending = false; doPlayChime(); }
  }
  document.addEventListener('click',      onFirstGesture, { capture:true, once:true });
  document.addEventListener('keydown',    onFirstGesture, { capture:true, once:true });
  document.addEventListener('touchstart', onFirstGesture, { capture:true, once:true });

  function playChime() {
    // Don't create AudioContext before user gesture — queue it instead
    if (!_audioCtx) { _chimePending = true; return; }
    if (_audioCtx.state === 'running') { doPlayChime(); }
    else { _chimePending = true; }
  }

  // ── Show/hide the post-it ─────────────────────────────────────────
  function showGreeting(city) {
    const el     = document.getElementById('visitor-greeting');
    const cityEl = document.getElementById('vg-city');
    if (!el) return;
    if (cityEl) cityEl.textContent = city || 'the world';

    // Set hidden state first (no transition)
    el.style.transition  = 'none';
    el.style.opacity     = '0';
    el.style.transform   = 'translateX(-50%) translateY(50px) rotate(-2.5deg) scale(0.8)';
    el.style.display     = 'block';

    // Force reflow so browser registers the hidden state
    void el.offsetHeight;

    // Now animate in
    el.style.transition  = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), opacity 0.35s ease';
    el.style.opacity     = '1';
    el.style.transform   = 'translateX(-50%) translateY(0) rotate(-2.5deg) scale(1)';

    playChime();

    // Animate out after 7s
    setTimeout(() => {
      el.style.transition = 'transform 0.4s ease, opacity 0.35s ease';
      el.style.opacity    = '0';
      el.style.transform  = 'translateX(-50%) translateY(30px) rotate(-2.5deg) scale(0.9)';
      _chimePending = false;
    }, 7000);
  }

  // ── Get city — timezone first (instant), then real geo ───────────
  function getCityFromTimezone() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; // e.g. "America/New_York"
      const part = tz.split('/').pop().replace(/_/g, ' '); // "New York"
      return part || null;
    } catch(e) { return null; }
  }

  async function tryGetRealCity() {
    // ipinfo.io: free, CORS-enabled, no key needed (50k/month)
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 3000);
      const r = await fetch('https://ipinfo.io/json', { signal: ctrl.signal });
      clearTimeout(tid);
      if (r.ok) {
        const d = await r.json();
        if (d?.city && d.city.trim()) return d.city.trim();
      }
    } catch(e) {}
    return null;
  }

  // ── Trigger on load ───────────────────────────────────────────────
  window.addEventListener('load', () => {
    setTimeout(() => {
      // 1. Show immediately with timezone-derived city (no API needed)
      const tzCity = getCityFromTimezone();
      showGreeting(tzCity);

      // 2. Try real IP geo — update text if we get a better answer
      const cityEl = document.getElementById('vg-city');
      tryGetRealCity().then(city => {
        if (city && cityEl) cityEl.textContent = city;
      });
    }, 1200);
  });
})();


// ═══════════════════════════════════════════
// KEYBOARD ACCESS — click-only elements (post-its, photo) become buttons
// ═══════════════════════════════════════════
document.querySelectorAll('[onclick]').forEach(el => {
  if (['A', 'BUTTON', 'INPUT', 'TEXTAREA'].includes(el.tagName) || el.hasAttribute('tabindex')) return;
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
});
