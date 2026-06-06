const express   = require('express');
const bp        = require('body-parser');
const http      = require('http');
const path      = require('path');
const corsM     = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app    = express();
const server = http.createServer(app);

app.use(corsM());

// ── PROXY must come BEFORE body-parser so it can stream the raw body ────────
// /chatbot/chat/suggestions  → http://localhost:8000/api/chat/suggestions
// /chatbot/chat/stream       → http://localhost:8000/api/chat/stream  (SSE)
// /chatbot/health            → http://localhost:8000/api/health
app.use('/chatbot', createProxyMiddleware({
  target      : 'http://localhost:8000',
  changeOrigin: true,
  pathRewrite : (p) => '/api' + p,
  selfHandleResponse: false,
  on: {
    error: (_err, _req, res) => {
      if (!res.headersSent) {
        res.status(502).json({ error: 'Chat service is unavailable. Make sure the Python backend is running on port 8000.' });
      }
    }
  }
}));

// ── body-parser for remaining routes ───────────────────────────────────────
app.use(bp.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Portfolio Data ──────────────────────────────────────────────────────────
const portfolio = {
  name : 'Suprava Maharjan',
  title: 'BSc IT Student & Aspiring Developer',
  about: 'A motivated and results-driven individual with a strong commitment to personal and professional growth. Skilled at applying technical knowledge and practical experience to solve problems and support organizational goals. Demonstrates strong communication, teamwork, and adaptability in dynamic environments.',
  contact: { phone: '9848706001', email: 'supravamaharjan9@gmail.com', location: 'Kathmandu, Nepal' },
  education: [
    { year:'2078 B.S.',        degree:'Secondary Education Examination (SEE)',              school:'Model School, Thankot',                                              icon:'🏫' },
    { year:'2079 – 2081 B.S.', degree:'+2 Science (Grade 11 & 12)',                        school:'Kathmandu BernHardt Secondary School and College, Balkhu, Kathmandu', icon:'📚' },
    { year:'2082 – Present',   degree:'Bachelor of Science in Information Technology (BSc IT)', school:'Techspire College, Naya Baneshwor, Kathmandu',                 icon:'🎓' }
  ],
  projects: [
    { title:'Restaurant Management System', type:'Python Project',  emoji:'🍽️', color:'#f59e0b',
      description:'Developed a role-based system supporting Admin, Manager, Chef, and Customer functionalities with order processing, menu management, and modular architecture.',
      tags:['Python','OOP','File I/O','Role-Based System'],
      highlights:['Role-based access control','Order & menu management','Modular architecture','Text-based reporting'] },
    { title:'Network Topology Design',      type:'Academic Project', emoji:'🌐', color:'#22d3ee',
      description:'Designed and configured a network with VLAN segmentation and inter-VLAN routing. Implemented basic network security measures.',
      tags:['Networking','VLAN','Security','Routing'],
      highlights:['VLAN segmentation','Inter-VLAN routing','Network security','Topology design'] },
    { title:'Web Design & Development',     type:'Course Project',   emoji:'💻', color:'#8b5cf6',
      description:'Designed and developed a responsive multi-page website (8+ pages) using HTML, CSS, and JavaScript with reusable UI components.',
      tags:['HTML','CSS','JavaScript','Responsive Design'],
      highlights:['8+ page responsive site','Reusable components','Interactive UI','Cross-browser compat'] }
  ],
  keySkills:['Communication & Interpersonal Skills','Time Management','Problem-Solving Attitude','Critical Thinking','Adaptability & Flexibility','MS Word, Excel, PowerPoint'],
  technicalSkills:[
    { name:'HTML & CSS',          level:75, icon:'🎨' },
    { name:'JavaScript',          level:55, icon:'⚡' },
    { name:'Python Programming',  level:60, icon:'🐍' },
    { name:'Computer Networking', level:65, icon:'🌐' },
    { name:'IP Addressing',       level:60, icon:'🔌' }
  ]
};

app.get('/api/portfolio', (_req, res) => res.json(portfolio));

const msgs = [];
app.post('/api/message', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ error: 'All fields are required.' });
  msgs.push({ id: Date.now(), name, email, message, ts: new Date().toISOString() });
  console.log('📩 Contact:', name, email);
  res.json({ success: true, message: "Message received! Suprava will get back to you soon. 🎉" });
});

// ── Start ───────────────────────────────────────────────────────────────────
const PORT = 3000;
server.listen(PORT, () =>
  console.log(`\n🚀  Portfolio  → http://localhost:${PORT}\n💬  Chatbot    → http://localhost:8000 (proxied via /chatbot)\n`)
);
