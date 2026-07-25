// ---- project data: edit this array to add/update projects ----
const projects = [
    {
        name: "dev-dashboard",
        status: "live",
        desc: "داشبورد مدیریتی با نقش‌های کاربری، نمودار داینامیک، تم دارک/لایت، جست‌وجوی سراسری و پنل اعلانات.",
        tags: ["NestJS", "MySQL", "Railway", "GitHub Pages"],
        demo: "https://sohe20.github.io/dev-dashboard/",
        repo: "https://github.com/Sohe20/dev-dashboard"
    },
    {
        name: "آموزشیار (Amoozeshyar)",
        status: "dev",
        desc: "پورتال دانشجویی با ۲۱ صفحه‌ی فرانت‌اند، احراز هویت توکنی و اتصال کامل به API نوشته‌شده با Django REST Framework.",
        tags: ["Django REST Framework", "JavaScript", "REST API"],
        demo: "",
        repo: ""
    },
    {
        name: "Task Manage",
        status: "dev",
        desc: "بک‌اند مدیریت وظایف با معماری تمیز، مهاجرت‌های enum و کوئری‌های پیچیده روی PostgreSQL.",
        tags: ["NestJS", "TypeORM", "PostgreSQL"],
        demo: "",
        repo: ""
    },
    {
        name: "NestJS E-commerce",
        status: "dev",
        desc: "هسته‌ی بک‌اند یک فروشگاه آنلاین با ساختار ماژولار و پایگاه‌داده‌ی PostgreSQL.",
        tags: ["NestJS", "PostgreSQL", "TypeORM"],
        demo: "",
        repo: ""
    },
    {
        name: "Todo App",
        status: "live",
        desc: "اپلیکیشن تک‌صفحه‌ای با معماری کلاس‌محور، ناوبری بر اساس دسته‌بندی و ظاهر گلس‌مورفیسم با تم دارک/لایت.",
        tags: ["JavaScript", "HTML/CSS", "SPA"],
        demo: "",
        repo: ""
    },
    {
        name: "Weather App",
        status: "live",
        desc: "اپ آب‌وهوا با API رایگان Open-Meteo (بدون نیاز به کلید)، پشتیبانی از نام شهرهای فارسی و نگاشت کدهای هواشناسی WMO.",
        tags: ["JavaScript", "Open-Meteo API"],
        demo: "",
        repo: ""
    },
    {
        name: "Cart Testing (BDD Demo)",
        status: "dev",
        desc: "پروژه‌ی نمایشی تست رفتارمحور (BDD) با Cucumber.js برای سناریوهای سبد خرید، همراه با داشبورد بصری برای نمایش نتایج تست.",
        tags: ["Cucumber.js", "BDD", "JavaScript"],
        demo: "",
        repo: "https://github.com/Sohe20/cart-testing"
    }

];

const statusMeta = {
    live: { label: "فعال / آنلاین", cls: "live" },
    dev: { label: "در حال توسعه", cls: "dev" }
};

function linkRow(url, label) {
    if (!url) return `<span class="link-btn disabled">${label} —</span>`;
    return `<a class="link-btn" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
}

const list = document.getElementById('serviceList');
list.innerHTML = projects.map(p => {
    const s = statusMeta[p.status];
    return `
      <article class="service">
        <div class="service-main">
          <div class="service-top">
            <span class="service-name">${p.name}</span>
            <span class="badge ${s.cls}"><span class="lvl"></span>${s.label}</span>
          </div>
          <p class="service-desc">${p.desc}</p>
          <div class="service-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
        <div class="service-links">
          ${linkRow(p.demo, "دمو زنده")}
          ${linkRow(p.repo, "ریپازیتوری")}
        </div>
      </article>
    `;
}).join('');

// ---- clock + uptime (signature status bar) ----
const clockEl = document.getElementById('clock');
const uptimeEl = document.getElementById('uptime');
const startTime = Date.now();

function pad(n) { return String(n).padStart(2, '0'); }

function tick() {
    const now = new Date();
    clockEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const h = Math.floor(elapsed / 3600);
    const m = Math.floor((elapsed % 3600) / 60);
    const s = elapsed % 60;
    uptimeEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
}
tick();
setInterval(tick, 1000);

// ---- theme toggle ----
const themeBtn = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const body = document.body;

function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☾' : '☀';
    themeLabel.textContent = theme === 'dark' ? 'دارک' : 'لایت';
}

const saved = 'dark';
applyTheme(saved);

themeBtn.addEventListener('click', () => {
    const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
});

document.getElementById('year').textContent = new Date().getFullYear();