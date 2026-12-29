# Ali Kheiri — Portfolio (`447-C`)

ساختار پایه‌ی وب‌سایت پورتفولیوی **علی خیری**، آماده برای ساخت و انتشار خودکار روی **GitHub Pages**:

- **آدرس نهایی سایت:** https://alikheiri.github.io/portfolio/
- **ریپازیتوری:** https://github.com/alikheiri/portfolio

## ساختار پروژه

```text
portfolio/
├── .github/workflows/
│   └── deploy-pages.yml      # استقرار خودکار روی GitHub Pages
├── assets/
│   ├── branding/             # لوگو، فاوآیکون و نشان 447-C
│   ├── cinema/
│   │   ├── posters/          # پوستر فیلم‌ها
│   │   ├── stills/           # فریم‌های سینمایی
│   │   └── bts/              # تصاویر پشت صحنه
│   ├── color/                # تصاویر قبل/بعد اصلاح رنگ و اسکوپ‌ها
│   ├── graphics/
│   │   ├── logos/            # طراحی لوگو
│   │   ├── cards/            # کارت ویزیت
│   │   ├── banners/          # بنرها و پوسترها
│   │   └── thumbnails/       # تامبنیل یوتیوب
│   ├── photos/               # مجموعه‌های عکاسی
│   ├── videos/               # کاور تیزرها، ریلزها و شوریل
│   └── fonts/                # فونت‌های اختیاری لوکال
├── src/
│   ├── styles/
│   │   ├── tokens.css        # متغیرهای رنگ، فونت و فاصله‌گذاری
│   │   ├── base.css          # استایل پایه
│   │   └── rtl.css           # قوانین راست‌به‌چپ فارسی
│   ├── scripts/
│   │   └── main.js           # اسکریپت اصلی و سوئیچ EN/FA
│   └── data/
│       └── site.json         # تنظیمات و لینک‌های پایه سایت
├── docs/
│   └── STRUCTURE.md          # مستندات معماری پروژه
├── .nojekyll
├── .gitignore
├── index.html
└── 404.html
```

## فعال‌سازی GitHub Pages

یک‌بار از مسیر **Settings → Pages → Build and deployment** گزینه‌ی **Source** را روی **GitHub Actions** قرار دهید. بعد از آن، با هر `git push` روی شاخه‌ی `main` سایت به‌صورت خودکار آپدیت می‌شود.
