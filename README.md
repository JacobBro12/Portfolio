# JacobDev — Full-Stack Portfolio

A dark, animated, bilingual (EN/UZ) full-stack developer portfolio.
Frontend is plain HTML/CSS/JS (no build step) with a Three.js hero
scene. Backend is a small Express API that handles the contact form.

---

## 🇺🇿 Loyiha haqida

Bu — to'liq ishlaydigan, ikki tilli (ingliz/o'zbek), qorong'i (dark)
mavzudagi full-stack portfolio sayt. Frontend va backend butunlay
alohida papkalarda joylashgan, shuning uchun ularni bir-biridan
mustaqil tahrirlash va joylashtirish (deploy) mumkin.

Kodlar orasida izoh (comment) yozilmagan — o'rniga shu README fayl
sizga nima qayerda joylashganini va nimani o'zgartirish kerakligini
to'liq tushuntirib beradi.

## Papka tuzilishi

```
jacobdev-portfolio/
├── frontend/                  ← Sayt (HTML, CSS, JS)
│   ├── index.html             ← Sahifa strukturasi
│   ├── css/
│   │   ├── base.css           ← Ranglar, shriftlar, asosiy sozlamalar
│   │   ├── style.css          ← Barcha bo'limlarning dizayni
│   │   ├── animations.css     ← Animatsiyalar, loading ekrani
│   │   └── responsive.css     ← Mobil/planshet moslashuvi
│   ├── js/
│   │   ├── data.js            ← ★ SIZNING MA'LUMOTLARINGIZ (asosiy fayl)
│   │   ├── translations.js    ← Interfeys matnlari (EN/UZ)
│   │   ├── render.js          ← Ma'lumotlarni sahifaga chiqarish
│   │   ├── language.js        ← Til almashtirish logikasi
│   │   ├── loader.js          ← Yuklanish ekrani logikasi
│   │   ├── heroScene.js       ← 3D fon animatsiyasi (Three.js)
│   │   ├── effects.js         ← Kursor, tilt, scroll animatsiyalar
│   │   └── main.js            ← Bosh fayl — hammasini birlashtiradi
│   └── assets/
│       └── favicon.svg        ← Sayt ikonkasi
│
└── backend/                   ← Contact-forma uchun API server
    ├── server.js               ← Serverni ishga tushiruvchi fayl
    ├── package.json
    ├── .env.example            ← Maxfiy sozlamalar namunasi
    ├── config/env.js
    ├── routes/contactRoutes.js
    ├── controllers/contactController.js
    ├── middleware/
    ├── utils/mailer.js
    └── data/messages.json      ← Kelgan xabarlar shu yerga yoziladi
```

---

## Ishga tushirish

### Frontend

Frontend uchun hech qanday o'rnatish (npm install) shart emas —
oddiy HTML/CSS/JS.

1. `frontend` papkasini oching
2. `index.html` faylini brauzerda oching (ikki marta bosing)

Eng yaxshi natija uchun VS Code'dagi **Live Server** kengaytmasidan
foydalaning — bu ba'zi brauzer cheklovlarining oldini oladi.

### Backend (aloqa formasi uchun)

Backend faqat "Contact" (Bog'lanish) formasi xabarlarni qabul
qilishi va sizga email yuborishi uchun kerak.

```bash
cd backend
npm install
cp .env.example .env
```

`.env` faylini oching va o'z ma'lumotlaringizni kiriting (pastdagi
"Email yuborishni yoqish" bo'limiga qarang). Keyin:

```bash
npm run dev
```

Server `http://localhost:5000` manzilida ishga tushadi. Frontend
avtomatik shu manzilga xabar yuboradi (`frontend/js/main.js`
faylidagi `API_BASE_URL`).

Agar backend ishga tushirilmagan bo'lsa ham, sayt to'liq ishlayveradi
— faqat "Send Message" tugmasi xabar yubora olmaydi.

---

## ★ MUHIM: Nimalarni tahrirlash kerak

Deyarli barcha shaxsiy ma'lumotlar **bitta faylda** joylashgan:

### 1. Ism, lavozim, matnlar, loyihalar, ko'nikmalar
**`frontend/js/data.js`** — shu faylni oching. U yerda:
- `fullName`, `role`, `tagline`, `aboutText` — o'zingiz haqingizda
- `location`, `yearsExperience`, `projectsCompleted`, `technologiesCount`
- `skills` — frontend/backend/tools ro'yxatlari va foiz darajalari
- `projects` — har bir loyiha uchun sarlavha, tavsif (en/uz), rasm,
  teglar va havolalar (`demoUrl`, `codeUrl`)
- `experience` — ish tajribangiz (kompaniya, davr, tavsif)

Har bir matn maydoni `{ en: "...", uz: "..." }` ko'rinishida —
ikkala tilni ham to'ldirishni unutmang.

### 2. Ijtimoiy tarmoqlar va aloqa (Gmail, Telegram, Instagram...)
Xuddi shu faylda, **`socials`** obyekti:

```js
socials: {
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  telegram: "https://t.me/your_username",
  instagram: "https://instagram.com/your_username",
  gmail: "mailto:your.email@gmail.com"
}
```

Bu havolalar avtomatik ravishda "Contact" bo'limi va sahifa
tepasidagi ijtimoiy ikonkalarga qo'llanadi — boshqa hech narsani
o'zgartirish shart emas.

### 3. Rasmlar
Hozircha loyihalar uchun **Lorem Picsum** (bepul placeholder rasm
xizmati) dan tasodifiy chiroyli rasmlar ishlatilgan. O'z rasmlaringiz
tayyor bo'lganda, `data.js` dagi har bir loyihaning `image` maydonini
almashtiring:

```js
image: "https://picsum.photos/seed/jacobdev-ecommerce/700/500"
```

O'zingizning rasm faylingizni `frontend/assets/` papkasiga qo'yib,
shu yerga `"assets/mening-rasmim.jpg"` deb yozishingiz kifoya.

### 4. Logotip
Logotip `index.html` faylida ikki joyda inline SVG sifatida
yozilgan (navbar va loading ekranida) — ikkalasida ham "JD" harflari
bor. O'zgartirish uchun shu SVG kodidagi `<text>...</text>` qismini
tahrirlang yoki butunlay o'z logotipingiz bilan almashtiring.

### 5. Hero fonidagi 3D animatsiya va About bo'limidagi Kali konsol
Hero bo'limining foni **`frontend/js/heroScene.js`** faylida Three.js
bilan yozilgan — to'lqinlanuvchi wireframe "grid" va sayoq
yulduzchalar, sichqoncha harakatiga mos parallaks bilan. Rangi va
tezligini shu fayldagi `gridMaterial`/`starMaterial` va `wave`
hisoblanadigan qatordan o'zgartirish mumkin.

About bo'limidagi "terminal oynasi" Kali Linux konsol sessiyasini
taqlid qiladi. Uning matnini **`index.html`** faylida, `about-visual`
qismidagi `<pre class="code-window-body">` ichida topasiz — xohlagan
buyruq/matn bilan almashtirishingiz mumkin.

### 6. Email yuborishni yoqish (backend)
`backend/.env` faylida:

```
EMAIL_USER=sizning.emailingiz@gmail.com
EMAIL_PASS=gmail-app-parolingiz
EMAIL_TO=xabar_kelishi_kerak_bolgan_email
```

`EMAIL_PASS` — bu oddiy Gmail parolingiz emas, balki Google
hisobingizda yaratiladigan maxsus **"App Password"** (16 xonali kod).
Buni Google Account → Security → 2-Step Verification → App Passwords
bo'limidan olishingiz mumkin.

### 7. Interfeys matnlari (tugmalar, sarlavhalar)
Agar "Send Message", "About Me" kabi umumiy interfeys matnlarini
o'zgartirmoqchi bo'lsangiz — **`frontend/js/translations.js`**
faylini oching.

### 8. Ranglar va dizayn
Barcha ranglar **`frontend/css/base.css`** faylining yuqorisida,
`:root` ichida o'zgaruvchi sifatida berilgan (`--amber`, `--mint`,
`--rose`, `--void` va h.k.) — shu yerdan butun sayt rangini
o'zgartirishingiz mumkin.

### 9. Backend manzili (deploy qilganda)
Agar backendni boshqa domenga joylasangiz, **`frontend/js/main.js`**
faylining birinchi qatoridagi `API_BASE_URL` ni yangilang:

```js
const API_BASE_URL = 'https://sizning-api-manzilingiz.com/api';
```

---

## Texnologiyalar

**Frontend:** HTML5, CSS3 (custom properties, Grid, Flexbox), Vanilla
JavaScript (ES6+), Three.js (3D fon animatsiyasi) — build tool
talab qilinmaydi.

**Backend:** Node.js, Express.js, Nodemailer, CORS, dotenv.

## Xususiyatlar

- To'liq moslashuvchan (mobil, planshet, desktop)
- Ingliz / o'zbek tillari orasida almashish (localStorage'da saqlanadi)
- Kali Linux uslubidagi terminal boot-log yuklanish ekrani (istalgan joyni bosib o'tkazib yuborish mumkin)
- Hero bo'limida to'lqinlanuvchi 3D "grid" fon animatsiyasi (Three.js)
- About bo'limida Kali Linux konsol sessiyasini taqlid qiluvchi terminal oynasi
- Sichqoncha bosilganda kartalarning 3D tilt effekti
- Scroll qilinganda paydo bo'luvchi animatsiyalar
- Maxsus kursor effekti (faqat sichqonchali qurilmalarda)
- Ishlaydigan "Contact" formasi (backend orqali)

## Deploy qilish bo'yicha tavsiya

- **Frontend:** Vercel, Netlify yoki GitHub Pages — `frontend`
  papkasini shunchaki yuklash kifoya.
- **Backend:** Render, Railway yoki Fly.io — `backend` papkasini
  alohida deploy qiling va environment variable'larni (`.env`
  dagilarni) hosting sozlamalarida kiriting.
- Deploy qilgach, `API_BASE_URL` (frontend) va `FRONTEND_URL`
  (backend `.env`) qiymatlarini haqiqiy domenlaringizga yangilashni
  unutmang.

---

## English summary

Everything you need to personalize lives in **`frontend/js/data.js`**
(name, bio, projects, skills, experience, social links) and
**`backend/.env`** (email credentials for the contact form — copy
`.env.example` to `.env` first). See the Uzbek sections above for
full field-by-field guidance — the structure mirrors this summary
closely enough to follow even without translation. Project images
currently come from Lorem Picsum (a free placeholder image service)
so the layout looks complete out of the box; swap the `image` URLs
in `data.js` for your own screenshots whenever you're ready.
#   P o r t f o l i o  
 