const PORTFOLIO_DATA = {
  brand: "JacobDev",
  fullName: "Jacob",

  role: {
    en: "Full-Stack Web Developer",
    uz: "Full-Stack Veb Dasturchi",
  },

  tagline: {
    en: "I build fast, scalable and delightful web experiences from front to back.",
    uz: "Men boshidan oxirigacha tez, kengaytiriladigan va zavqli veb-ilovalar yarataman.",
  },

  aboutText: {
    en: "I'm Jacob, a full-stack web developer who enjoys turning complex problems into clean, usable products. My days move between crafting interfaces that feel intuitive and building APIs that stay reliable under real traffic. I care about readable code, thoughtful architecture, and shipping things that actually help people — and I'm always picking up something new along the way.",
    uz: "Men Jacob — murakkab muammolarni toza va qulay mahsulotlarga aylantirishni yoqtiradigan full-stack veb-dasturchiman. Kunlarim intuitiv interfeyslar yaratish va real yuklama ostida ham ishonchli ishlaydigan API'lar qurish orasida o'tadi. Men o'qilishi oson kod, puxta arxitektura va odamlarga haqiqatan foyda keltiradigan narsalarni yaratishga ahamiyat beraman — va doim yangi narsalarni o'rganib boraman.",
  },

  location: "Tashkent, Uzbekistan",
  yearsExperience: 5,
  projectsCompleted: 20,
  technologiesCount: 16,

  email: "mr.iqbol.radulov.12@gmail.com",
  resumeUrl: "#",

  socials: {
    github: "https://github.com/JacobBro12",
    linkedin: "https://linkedin.com/in/jacob-rasulov",
    telegram: "https://t.me/rslv21cld",
    instagram: "https://instagram.com/iqbol_rasulov_",
    gmail: "mailto:mr.iqbol.radulov.12@gmail.com",
  },

  skills: {
    frontend: [
      { name: "HTML5 & CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "React.js", level: 85 },
      { name: "TypeScript", level: 75 },
      { name: "Tailwind CSS", level: 88 },
    ],
    backend: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 88 },
      { name: "MongoDB", level: 78 },
      { name: "PostgreSQL", level: 62 },
      { name: "REST API Design", level: 90 },
    ],
    tools: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 68 },
      { name: "Figma", level: 75 },
      { name: "Postman", level: 85 },
      { name: "Webpack / Vite", level: 78 },
    ],
  },

  projects: [
    {
      title: "E-Commerce Platform",
      description: {
        en: "A full-featured online store with product filtering, a secure Stripe checkout and an admin dashboard for managing orders.",
        uz: "Mahsulotlarni filtrlash, xavfsiz Stripe orqali to'lov va buyurtmalarni boshqarish uchun admin panelga ega to'liq funksional onlayn do'kon.",
      },
      image: "https://picsum.photos/seed/jacobdev-ecommerce/700/500",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      title: "Task Management App",
      description: {
        en: "A Trello-style board with drag-and-drop tasks, team workspaces and live updates powered by WebSockets.",
        uz: "Vazifalarni sudrab olib o'tish, jamoaviy ish maydonlari va WebSocket orqali real vaqtda yangilanadigan Trello uslubidagi taxta.",
      },
      image: "https://picsum.photos/seed/jacobdev-taskapp/700/500",
      tags: ["React", "Socket.io", "Express", "PostgreSQL"],
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      title: "Real-Time Chat App",
      description: {
        en: "A messaging app with private rooms, typing indicators and JWT-based authentication for secure sign-in.",
        uz: "Xavfsiz kirish uchun JWT autentifikatsiyasi, shaxsiy xonalar va yozish holatini ko'rsatuvchi xabar almashish ilovasi.",
      },
      image: "https://picsum.photos/seed/jacobdev-chatapp/700/500",
      tags: ["React", "Socket.io", "Node.js", "JWT"],
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      title: "Weather Analytics Dashboard",
      description: {
        en: "A dashboard that visualizes live weather data across cities with interactive charts and a Node.js proxy API.",
        uz: "Shaharlar bo'yicha jonli ob-havo ma'lumotlarini interaktiv grafiklar va Node.js proksi API orqali vizuallashtiruvchi boshqaruv paneli.",
      },
      image: "https://picsum.photos/seed/jacobdev-weather/700/500",
      tags: ["JavaScript", "Chart.js", "Node.js", "REST API"],
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      title: "Blog & CMS Platform",
      description: {
        en: "A content platform with a markdown editor, tag-based search and a clean reading experience on every device.",
        uz: "Markdown muharriri, teglar bo'yicha qidiruv va har qanday qurilmada qulay o'qish tajribasiga ega kontent platformasi.",
      },
      image: "https://picsum.photos/seed/jacobdev-blogcms/700/500",
      tags: ["Next.js", "PostgreSQL", "Prisma", "Markdown"],
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      title: "Analytics Dashboard",
      description: {
        en: "A data visualization dashboard turning raw metrics into clear charts, built with a component-driven architecture.",
        uz: "Xom ma'lumotlarni aniq grafiklarga aylantiruvchi, komponentlarga asoslangan arxitektura bilan qurilgan tahliliy boshqaruv paneli.",
      },
      image: "https://picsum.photos/seed/jacobdev-analytics/700/500",
      tags: ["React", "D3.js", "Express", "Redux"],
      demoUrl: "#",
      codeUrl: "#",
    },
  ],

  experience: [
    {
      role: { en: "Full-Stack Developer", uz: "Full-Stack Dasturchi" },
      company: "JacobBro",
      period: { en: "2023 — Present", uz: "2023 — Hozirgacha" },
      description: {
        en: "Building and maintaining full-stack features with React and Node.js, working closely with designers and backend engineers to ship reliable products end to end.",
        uz: "React va Node.js yordamida to'liq funksional imkoniyatlarni yaratish va qo'llab-quvvatlash, dizaynerlar va backend muhandislari bilan yaqindan hamkorlik qilib, ishonchli mahsulotlarni boshidan oxirigacha yetkazish.",
      },
    },
    {
      role: { en: "Frontend Developer", uz: "Frontend Dasturchi" },
      company: "Previous Company",
      period: { en: "2022 — 2023", uz: "2022 — 2023" },
      description: {
        en: "Developed responsive interfaces and reusable component libraries, improving page performance and accessibility across the product.",
        uz: "Moslashuvchan interfeyslar va qayta ishlatiladigan komponent kutubxonalarini ishlab chiqdim, mahsulot bo'ylab sahifa unumdorligi va qulayligini oshirdim.",
      },
    },
    {
      role: { en: "Junior Web Developer", uz: "Kichik Veb-Dasturchi" },
      company: "Chust IT school",
      period: { en: "2021 — 2022", uz: "2021 — 2022" },
      description: {
        en: "Learned the fundamentals of production web development — clean HTML/CSS, JavaScript basics and working inside a real Git workflow.",
        uz: "Ishlab chiqarish darajasidagi veb-dasturlash asoslarini o'rgandim — toza HTML/CSS, JavaScript asoslari va haqiqiy Git ish jarayonida ishlashni o'zlashtirdim.",
      },
    },
  ],
};
