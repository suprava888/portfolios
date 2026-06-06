/* ══════════════════════════════════════════
   Portfolio App — Suprava Maharjan
   Chatbot powered by pranavdahal/portfolio-chatbot
   (FastAPI + Gemini SSE backend)
══════════════════════════════════════════ */

const CHAT_BASE = '/chatbot'; // proxied by Express to http://localhost:8000/api

// ── Loader ───────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
    initParticles();
    initReveal();
  }, 1700);
});

// ── Cursor glow ──────────────────────────
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

// ── Typed animation ──────────────────────
const TITLES = ['BSc IT Student', 'Python Developer', 'Web Developer', 'Network Enthusiast', 'Problem Solver'];
let ti = 0, ci = 0, del = false;
const typedEl = document.getElementById('typed-title');
function typeLoop() {
  const cur = TITLES[ti];
  if (!del) { typedEl.textContent = cur.slice(0, ++ci); if (ci === cur.length) { del = true; setTimeout(typeLoop, 2000); return; } }
  else       { typedEl.textContent = cur.slice(0, --ci); if (ci === 0) { del = false; ti = (ti + 1) % TITLES.length; } }
  setTimeout(typeLoop, del ? 55 : 95);
}
typeLoop();

// ── Navbar ───────────────────────────────
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backTop').classList.toggle('show', window.scrollY > 400);
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) cur = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === cur));
});

document.getElementById('hamburger').addEventListener('click', () =>
  document.getElementById('navLinks').classList.toggle('open')
);
document.getElementById('backTop').addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

// ── Theme toggle ─────────────────────────
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
  themeBtn.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// ── Scroll reveal ────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.section, .edu-item, .proj-card, .stat-box, .ks-card, .skill-item, .contact-card');
  els.forEach(el => el.classList.add('reveal'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));

  // Skill bars
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar[data-level]').forEach(bar => {
          bar.style.width = bar.dataset.level + '%';
        });
        skillObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skills-left').forEach(el => skillObs.observe(el));
}

// ── Particle canvas ──────────────────────
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, dots = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 60; i++) {
    dots.push({ x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*1.5+.5, vx: (Math.random()-.5)*.3, vy: (Math.random()-.5)*.3 });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0||d.x > W) d.vx *= -1;
      if (d.y < 0||d.y > H) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(99,102,241,.5)';
      ctx.fill();
    });
    // connections
    for (let i = 0; i < dots.length; i++) for (let j = i+1; j < dots.length; j++) {
      const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(dots[i].x, dots[i].y);
        ctx.lineTo(dots[j].x, dots[j].y);
        ctx.strokeStyle = `rgba(99,102,241,${.15 * (1 - dist/120)})`;
        ctx.lineWidth = .6;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ── Portfolio data fetch ──────────────────
async function loadPortfolio() {
  try {
    const res  = await fetch('/api/portfolio');
    const data = await res.json();
    renderAbout(data);
    renderEducation(data.education);
    renderSkills(data.technicalSkills, data.keySkills);
    renderProjects(data.projects);
    renderContact(data.contact);
  } catch (err) { console.error('Portfolio load error:', err); }
}

function renderAbout(data) {
  document.getElementById('about-text').textContent = data.about;
}

function renderEducation(edu) {
  document.getElementById('edu-timeline').innerHTML = edu.map((e, i) => `
    <div class="edu-item reveal" style="transition-delay:${i*.15}s">
      <div class="edu-icon-badge">${e.icon}</div>
      <div class="edu-year">${e.year}</div>
      <div class="edu-degree">${e.degree}</div>
      <div class="edu-school">${e.school}</div>
    </div>`).join('');
}

const SKILL_ICONS = { 'HTML & CSS':'🎨','JavaScript':'⚡','Python Programming':'🐍','Computer Networking':'🌐','IP Addressing':'🔌' };
function renderSkills(tech, key) {
  document.getElementById('tech-skills').innerHTML = tech.map(s => `
    <div class="skill-item">
      <div class="skill-top">
        <span class="skill-name">${SKILL_ICONS[s.name]||'🔧'} ${s.name}</span>
        <span class="skill-pct">${s.level}%</span>
      </div>
      <div class="skill-track"><div class="skill-bar" data-level="${s.level}"></div></div>
    </div>`).join('');

  const ICONS = ['fas fa-comments','fas fa-clock','fas fa-lightbulb','fas fa-brain','fas fa-arrows-alt','fas fa-file-word'];
  document.getElementById('key-skills').innerHTML = key.map((k, i) => `
    <div class="ks-card"><i class="${ICONS[i]||'fas fa-check'}"></i> ${k}</div>`).join('');
}

const PROJ_COLORS = { 'Python Project':'#f59e0b', 'Academic Project':'#22d3ee', 'Course Project':'#8b5cf6' };
function renderProjects(projects) {
  document.getElementById('projects-grid').innerHTML = projects.map(p => {
    const c = p.color || PROJ_COLORS[p.type] || '#6366f1';
    const lighter = c + '22';
    return `
    <div class="proj-card">
      <div class="proj-header">
        <div class="proj-emoji-wrap" style="background:${lighter};border:1px solid ${c}44">${p.emoji}</div>
        <div class="proj-links">
          <span class="proj-link" title="Project detail"><i class="fas fa-external-link-alt"></i></span>
        </div>
      </div>
      <div class="proj-body">
        <div class="proj-type" style="color:${c}">${p.type}</div>
        <h3 class="proj-title">${p.title}</h3>
        <p class="proj-desc">${p.description}</p>
        ${p.highlights ? `<div class="proj-highlights"><ul>${p.highlights.map(h=>`<li>${h}</li>`).join('')}</ul></div>` : ''}
      </div>
      <div class="proj-tags">
        ${p.tags.map(t=>`<span class="proj-tag" style="color:${c};border-color:${c}44;background:${c}11">${t}</span>`).join('')}
      </div>
    </div>`;
  }).join('');
}

function renderContact(contact) {
  const cards = [
    { icon:'fas fa-envelope', label:'Email',    value: contact.email    },
    { icon:'fas fa-phone',    label:'Phone',    value: contact.phone    },
    { icon:'fas fa-map-marker-alt', label:'Location', value: contact.location }
  ];
  document.getElementById('contact-cards').innerHTML = cards.map(c => `
    <div class="contact-card">
      <div class="contact-icon"><i class="${c.icon}"></i></div>
      <div><h4>${c.label}</h4><p>${c.value}</p></div>
    </div>`).join('');
}

// ── Contact form ──────────────────────────
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const fb  = document.getElementById('formFeedback');
  const body = {
    name:    document.getElementById('fname').value,
    email:   document.getElementById('femail').value,
    message: document.getElementById('fmessage').value,
  };
  btn.disabled = true;
  btn.innerHTML = '<span>Sending…</span><i class="fas fa-spinner fa-spin"></i>';
  fb.textContent = '';
  fb.className = 'form-feedback';
  try {
    const r = await fetch('/api/message', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const d = await r.json();
    if (r.ok) { fb.textContent = '✅ ' + d.message; e.target.reset(); }
    else      { fb.textContent = '❌ ' + (d.error||'Something went wrong.'); fb.classList.add('error'); }
  } catch { fb.textContent = '❌ Network error. Please try again.'; fb.classList.add('error'); }
  finally  { btn.disabled=false; btn.innerHTML='<span>Send Message</span><i class="fas fa-paper-plane"></i>'; }
});

// ═══════════════════════════════════════════
//  CHATBOX  — SSE streaming via FastAPI backend
// ═══════════════════════════════════════════
const chatFab     = document.getElementById('chatFab');
const chatbox     = document.getElementById('chatbox');
const chatClose   = document.getElementById('chatClose');
const clearChat   = document.getElementById('clearChat');
const chatBody    = document.getElementById('chatBody');
const chatMsgs    = document.getElementById('chatMessages');
const chatInput   = document.getElementById('chatInput');
const chatSend    = document.getElementById('chatSend');
const typingInd   = document.getElementById('typingIndicator');
const chatSuggs   = document.getElementById('chatSuggestions');
const fabBadge    = document.getElementById('fabBadge');
const chatWelcome = document.getElementById('chatWelcome');

let chatOpen      = false;
let streaming     = false;
let unread        = 0;
let chatHistory   = [];   // [{role:'user'|'assistant', content:''}]

// ── Open / close ──────────────────────────
function openChat() {
  chatOpen = true;
  chatbox.classList.add('open');
  unread = 0;
  fabBadge.style.display = 'none';
  setTimeout(() => chatInput.focus(), 300);
  scrollChat();
}
function closeChat() {
  chatOpen = false;
  chatbox.classList.remove('open');
}

chatFab.addEventListener('click', () => chatOpen ? closeChat() : openChat());
chatClose.addEventListener('click', closeChat);
clearChat.addEventListener('click', () => {
  chatMsgs.innerHTML = '';
  chatHistory = [];
  chatWelcome.style.display = '';
});

// ── Scroll ────────────────────────────────
function scrollChat() {
  requestAnimationFrame(() => { chatBody.scrollTop = chatBody.scrollHeight; });
}

// ── Time ─────────────────────────────────
function nowTime() {
  return new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });
}

// ── Render a message bubble ───────────────
function addMessage(text, role, streaming = false) {
  chatWelcome.style.display = 'none';
  const row = document.createElement('div');
  row.className = `msg-row ${role}`;

  const avt = document.createElement('div');
  avt.className = 'msg-avatar';
  avt.textContent = role === 'bot' ? 'AI' : 'You';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';

  const textDiv = document.createElement('div');
  textDiv.className = 'msg-text';
  // Convert \n to <br> and bold **text**
  textDiv.innerHTML = formatText(text);

  const timeDiv = document.createElement('div');
  timeDiv.className = 'msg-time';
  timeDiv.textContent = nowTime();

  if (streaming) {
    const cursor = document.createElement('span');
    cursor.className = 'stream-cursor';
    textDiv.appendChild(cursor);
    bubble._cursor = cursor;
    bubble._textDiv = textDiv;
  }

  bubble.appendChild(textDiv);
  bubble.appendChild(timeDiv);
  row.appendChild(avt);
  row.appendChild(bubble);
  chatMsgs.appendChild(row);
  scrollChat();
  return bubble;
}

function formatText(str) {
  return str
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\n/g,'<br>');
}

// ── Streaming append ──────────────────────
function appendToStream(bubble, chunk) {
  if (!bubble._textDiv) return;
  // Remove cursor, insert text, reattach cursor
  const cursor = bubble._cursor;
  if (cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
  // Decode current text from innerHTML back to plain, then append
  bubble._rawText = (bubble._rawText || '') + chunk;
  bubble._textDiv.innerHTML = formatText(bubble._rawText);
  if (cursor) bubble._textDiv.appendChild(cursor);
  scrollChat();
}

function finalizeStream(bubble) {
  if (bubble._cursor) bubble._cursor.remove();
  bubble._rawText = bubble._rawText || '';
  bubble._textDiv.innerHTML = formatText(bubble._rawText);
  scrollChat();
}

// ── Send message → SSE stream ─────────────
async function sendMessage(text) {
  text = text.trim();
  if (!text || streaming) return;

  chatInput.value = '';
  chatInput.style.height = 'auto';
  hideSuggestions();

  addMessage(text, 'user');
  chatHistory.push({ role:'user', content: text });

  streaming = true;
  chatSend.disabled = true;
  typingInd.style.display = 'flex';
  scrollChat();

  const botBubble = addMessage('', 'bot', true);
  typingInd.style.display = 'none';

  try {
    const res = await fetch(`${CHAT_BASE}/chat/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: chatHistory.slice(-20) })
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const reader  = res.body.getReader();
    const decoder = new TextDecoder();
    let   buffer  = '';
    let   fullReply = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      // Parse SSE lines
      const lines = buffer.split('\n');
      buffer = lines.pop(); // keep incomplete line

      for (const line of lines) {
        if (line.startsWith('event:')) continue;
        if (line.startsWith('data:')) {
          try {
            const payload = JSON.parse(line.slice(5).trim());
            if (payload.text !== undefined) {
              fullReply += payload.text;
              appendToStream(botBubble, payload.text);
            }
          } catch { /* skip malformed */ }
        }
      }
    }

    finalizeStream(botBubble);
    chatHistory.push({ role:'assistant', content: fullReply });

    if (!chatOpen) {
      unread++;
      fabBadge.style.display = 'flex';
      fabBadge.textContent   = unread;
    }

  } catch (err) {
    finalizeStream(botBubble);
    botBubble._textDiv.innerHTML = `⚠️ <em style="color:var(--red)">Could not connect to the chat service. Make sure the Python backend is running on port 8000.</em>`;
    console.error('Chat error:', err);
  } finally {
    streaming = false;
    chatSend.disabled = false;
    typingInd.style.display = 'none';
  }
}

// ── Input events ──────────────────────────
chatSend.addEventListener('click', () => sendMessage(chatInput.value));
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(chatInput.value); }
});
chatInput.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
});

// ── Load suggestions from API ─────────────
async function loadSuggestions() {
  try {
    const res  = await fetch(`${CHAT_BASE}/chat/suggestions`);
    const data = await res.json();
    if (!Array.isArray(data)) return;
    chatSuggs.innerHTML = data.slice(0, 4).map(s =>
      `<button class="sug-btn" data-q="${s.question.replace(/"/g,'&quot;')}">${s.question}</button>`
    ).join('');
    chatSuggs.querySelectorAll('.sug-btn').forEach(btn => {
      btn.addEventListener('click', () => { sendMessage(btn.dataset.q); });
    });
  } catch { /* suggestions are optional */ }
}
function hideSuggestions() {
  chatSuggs.innerHTML = '';
}

// ── Init ──────────────────────────────────
loadPortfolio();
loadSuggestions();
