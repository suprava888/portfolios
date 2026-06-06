# Custom Q&A for Suprava Maharjan's portfolio.
# These get matched first (exact / alias) before falling back to Gemini.

CUSTOM_QNA = [
    {
        "id": "intro",
        "question": "Who are you?",
        "answer": (
            "I'm Suprava's portfolio assistant! 👋 Suprava Maharjan is a motivated BSc IT student "
            "at Techspire College, Kathmandu. She's passionate about software development, "
            "networking, and continuous learning. Ask me about her skills, projects, or how to get in touch!"
        ),
        "aliases": [
            "who is suprava", "tell me about suprava", "introduce suprava",
            "about suprava", "who are you", "what are you"
        ],
    },
    {
        "id": "projects",
        "question": "What projects has Suprava built?",
        "answer": (
            "Suprava has built 3 projects:\n\n"
            "🍽️ Restaurant Management System (Python) — role-based system with Admin, Manager, Chef & Customer roles, "
            "order processing, menu management, and modular architecture.\n\n"
            "🌐 Network Topology Design — configured VLAN segmentation, inter-VLAN routing, and network security.\n\n"
            "💻 Web Design & Development — a responsive 8+ page website with reusable HTML, CSS & JS components."
        ),
        "aliases": ["projects", "show projects", "best projects", "what has she built", "her work"],
    },
    {
        "id": "skills",
        "question": "What are Suprava's skills?",
        "answer": (
            "🛠️ Technical Skills:\n"
            "• HTML & CSS (75%)\n"
            "• Python Programming (60%)\n"
            "• Computer Networking — LAN, WAN, VLAN, IP Addressing (65%)\n"
            "• JavaScript (55%)\n\n"
            "💡 Soft Skills:\n"
            "• Communication & Teamwork\n"
            "• Critical Thinking & Problem Solving\n"
            "• Time Management\n"
            "• Adaptability & Flexibility"
        ),
        "aliases": ["skills", "tech skills", "what can she do", "expertise", "technologies"],
    },
    {
        "id": "education",
        "question": "What is Suprava's education?",
        "answer": (
            "🎓 Suprava's academic journey:\n\n"
            "🏫 SEE (2078 B.S.) — Model School, Thankot\n"
            "📚 +2 Science, Grade 11 & 12 (2079–2081) — Kathmandu BernHardt Secondary School, Balkhu\n"
            "🎓 BSc IT (2082–Present) — Techspire College, Naya Baneshwor, Kathmandu"
        ),
        "aliases": ["education", "study", "college", "school", "degree", "academic background"],
    },
    {
        "id": "contact",
        "question": "How can I contact Suprava?",
        "answer": (
            "📬 Reach Suprava directly:\n\n"
            "✉️ Email: supravamaharjan9@gmail.com\n"
            "📱 Phone: 9848706001\n"
            "📍 Location: Kathmandu, Nepal\n\n"
            "You can also use the Contact form on this portfolio page to send a message directly!"
        ),
        "aliases": [
            "contact", "email", "phone", "how to hire", "hire suprava",
            "work with suprava", "get in touch", "reach out"
        ],
    },
    {
        "id": "python",
        "question": "Tell me about Suprava's Python skills",
        "answer": (
            "🐍 Suprava has solid Python fundamentals! She built a full Restaurant Management System using Python "
            "with Object-Oriented Programming, role-based access control, file I/O for data persistence, "
            "and a clean modular architecture. Proficiency level: 60% and growing! 📈"
        ),
        "aliases": ["python", "python skills", "python project"],
    },
    {
        "id": "networking",
        "question": "What networking skills does Suprava have?",
        "answer": (
            "🌐 Suprava has hands-on networking experience:\n"
            "• LAN & WAN fundamentals\n"
            "• IP Addressing & Subnetting\n"
            "• VLAN configuration & segmentation\n"
            "• Inter-VLAN routing\n"
            "• Basic network security\n\n"
            "She applied these in her Network Topology Design academic project."
        ),
        "aliases": ["networking", "network", "vlan", "lan", "wan", "ip addressing", "routing"],
    },
]
