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
│   ├── 404.html                ← Maxsus "sahifa topilmadi" xatolik sahifasi
│   ├── sitemap.xml             ← Qidiruv tizimlari uchun
│   ├── robots.txt              ← Qidiruv tizimlari uchun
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
│   │   ├── terminal.js        ← Interaktiv terminal buyruqlari
│   │   └── main.js            ← Bosh fayl — hammasini birlashtiradi
│   └── assets/
│       ├── favicon.svg        ← Sayt ikonkasi
│       └── og-image.png       ← Ijtimoiy tarmoq preview rasmi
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

Aloqa formasi endi standart holatda **Web3Forms** orqali ishlaydi
(pastdagi "Email yuborishni yoqish" bo'limiga qarang) — bu backend
shart emas. `backend/` papkasi faqat agar xabarlarni o'zingizning
serveringizda saqlamoqchi bo'lsangiz kerak bo'ladi:

```bash
cd backend
npm install
cp .env.example .env
```

`.env` faylini to'ldirib, so'ng:

```bash
npm run dev
```

Server `http://localhost:5000` manzilida ishga tushadi.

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

### 6. Email yuborishni yoqish — ENG OSON YO'L (backend shart emas!)
Aloqa formasi endi to'g'ridan-to'g'ri **Web3Forms** (bepul xizmat)
orqali ishlaydi — hech qanday backend ishga tushirish shart emas.

1. **web3forms.com** saytiga kiring
2. Faqat o'z emailingizni kiriting (ro'yxatdan o'tish shart emas) —
   sizga darhol **Access Key** beriladi
3. `frontend/js/main.js` faylining birinchi qatorini oching:
   ```js
   const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
   ```
   `YOUR_WEB3FORMS_ACCESS_KEY` o'rniga olgan kalitingizni qo'ying
4. Saqlang — tamom! Endi forma orqali yuborilgan xabarlar to'g'ridan-
   to'g'ri Gmailingizga keladi, hech qanday server kerak emas.

### 6-b. Muqobil yo'l — o'z backendingiz orqali
Agar xabarlarni o'zingizning serveringizda saqlamoqchi bo'lsangiz
(masalan kelajakda ma'lumotlar bazasiga ulash uchun), tayyor
`backend/` papkasidan foydalanishingiz ham mumkin — u yerda xuddi
shunday Gmail orqali yuborish logikasi bor:

```
cd backend
npm install
cp .env.example .env
```

`.env` faylida:
```
EMAIL_USER=sizning.emailingiz@gmail.com
EMAIL_PASS=gmail-app-parolingiz
EMAIL_TO=xabar_kelishi_kerak_bolgan_email
```

`EMAIL_PASS` — oddiy Gmail parolingiz emas, balki Google
hisobingizda yaratiladigan maxsus **"App Password"** (16 xonali kod,
Google Account → Security → 2-Step Verification → App Passwords).
Shundan so'ng `npm run dev` bilan serverni ishga tushiring va
`frontend/js/main.js` faylidagi forma yuborish logikasini backend
API manziliga (`http://localhost:5000/api/contact`) qaytarib
ulashingiz kerak bo'ladi.

### 7. Interfeys matnlari (tugmalar, sarlavhalar)
Agar "Send Message", "About Me" kabi umumiy interfeys matnlarini
o'zgartirmoqchi bo'lsangiz — **`frontend/js/translations.js`**
faylini oching.

### 8. Ranglar va dizayn
Barcha ranglar **`frontend/css/base.css`** faylining yuqorisida,
`:root` ichida o'zgaruvchi sifatida berilgan (`--amber`, `--mint`,
`--rose`, `--void` va h.k.) — shu yerdan butun sayt rangini
o'zgartirishingiz mumkin.

### 9. Backend manzili (agar 6-b variantdagi o'z backendingizni ishlatsangiz)
Web3Forms ishlatilsa, bu qadam kerak emas. Agar o'z backendingizni
deploy qilsangiz, `frontend/js/main.js` faylidagi forma yuborish
qismini backendingizning haqiqiy manziliga (masalan
`https://sizning-api-manzilingiz.com/api/contact`) yo'naltirishingiz
kerak bo'ladi.

### 10. SEO — domen manzilini yangilash
Saytni haqiqiy domenga (masalan Vercel/Netlify) joylagach, quyidagi
fayllarda uchraydigan **`https://your-domain.com`** matnini o'zingizning
haqiqiy manzilingizga almashtiring — bu ijtimoiy tarmoqlarda va
Google qidiruvida to'g'ri ko'rinish uchun kerak:
- `frontend/index.html` (`<head>` ichidagi Open Graph/Twitter teglari
  va JSON-LD qismi)
- `frontend/sitemap.xml`
- `frontend/robots.txt`

`og-image.png` (ijtimoiy tarmoq preview rasmi) `frontend/assets/`
papkasida — xohlasangiz o'z dizayningizdagi rasm bilan almashtiring
(tavsiya etilgan o'lcham: 1200×630).

### 11. Interaktiv terminal buyruqlari
Terminal bo'limidagi buyruqlar (`help`, `about`, `skills` va h.k.)
**`frontend/js/terminal.js`** faylidagi `buildCommands()` funksiyasida
yozilgan. Yangi buyruq qo'shish uchun shu obyektga
`nomi: () => { printHtml('...'); }` ko'rinishida yangi qator
qo'shishingiz kifoya.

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
- Ishlaydigan "Contact" formasi (Web3Forms orqali, backend shart emas)
- **Interaktiv terminal** — tashrif buyuruvchi haqiqiy buyruq yoza oladi (`help`, `about`, `skills`, `projects`, `experience`, `contact`, `social`, `whoami`, `clear`, hatto yashirin `sudo` ham bor)
- Maxsus, sayt uslubidagi **404 sahifa** (`404.html`)
- SEO: Open Graph / Twitter Card teglar, `sitemap.xml`, `robots.txt`, structured data (Google uchun)

## Deploy qilish bo'yicha tavsiya

- **Frontend:** Vercel, Netlify yoki GitHub Pages — `frontend`
  papkasini shunchaki yuklash kifoya. Web3Forms ishlatilsa, boshqa
  hech narsa deploy qilish shart emas.
- **Backend (ixtiyoriy, faqat 6-b variant uchun):** Render, Railway
  yoki Fly.io — `backend` papkasini alohida deploy qiling va
  environment variable'larni (`.env` dagilarni) hosting
  sozlamalarida kiriting.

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
