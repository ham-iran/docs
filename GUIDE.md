# راهنمای کامل پروژه مستندات هوش مصنوعی ایران

## 🚀 نصب و راه‌اندازی

### نصب وابستگی‌ها
```bash
npm install
```

### اجرای محیط توسعه
```bash
npm start
```

سایت در آدرس http://localhost:3000 اجرا می‌شود.

### ساخت نسخه نهایی
```bash
npm run build
```

فایل‌های نهایی در پوشه `build` تولید می‌شوند.

### مشاهده نسخه ساخته شده
```bash
npm run serve
```

## 📁 ساختار پروژه

```
hamiran-v2/
├── docs/                          # فایل‌های مستندات (Markdown)
│   ├── intro.md                   # صفحه معرفی
│   ├── getting-started/           # راهنمای شروع
│   │   ├── quickstart.md
│   │   ├── authentication.md
│   │   └── your-first-request.md
│   ├── api-reference/             # مرجع API
│   │   ├── overview.md
│   │   ├── models.md
│   │   ├── chat.md
│   │   ├── completions.md
│   │   ├── embeddings.md
│   │   └── images.md
│   ├── guides/                    # راهنماها
│   │   ├── prompt-engineering.md
│   │   ├── error-handling.md
│   │   ├── rate-limits.md
│   │   └── best-practices.md
│   ├── sdks/                      # راهنمای SDK ها
│   │   ├── python.md
│   │   ├── javascript.md
│   │   └── curl.md
│   ├── examples.md                # مثال‌های کاربردی
│   └── faq.md                     # سوالات متداول
│
├── src/                           # فایل‌های React
│   ├── css/
│   │   └── custom.css            # استایل‌های سفارشی
│   └── pages/
│       ├── index.js              # صفحه اصلی
│       └── index.module.css      # استایل صفحه اصلی
│
├── static/                        # فایل‌های استاتیک
│   └── img/
│       └── logo.svg              # لوگو
│
├── docusaurus.config.js           # تنظیمات اصلی Docusaurus
├── sidebars.js                    # تنظیمات منوی کناری
├── babel.config.js                # تنظیمات Babel
├── package.json                   # وابستگی‌ها
└── README.md                      # راهنمای مختصر
```

## ✨ ویژگی‌ها

- ✅ پشتیبانی کامل از زبان فارسی
- ✅ فونت Vazirmatn برای خوانایی بهتر
- ✅ RTL (راست به چپ)
- ✅ Dark Mode
- ✅ Responsive Design
- ✅ ساختار مشابه OpenAI
- ✅ Syntax Highlighting برای کدها
- ✅ جستجو (در نسخه build)

## 📝 نحوه افزودن مستندات جدید

### 1. ایجاد فایل Markdown جدید

در پوشه مناسب یک فایل `.md` جدید بسازید:

```bash
touch docs/api-reference/new-feature.md
```

### 2. افزودن به Sidebar

فایل `sidebars.js` را ویرایش کنید:

```javascript
{
  type: 'category',
  label: 'مرجع API',
  items: [
    'api-reference/overview',
    'api-reference/new-feature',  // اضافه کردن
    // ...
  ],
}
```

### 3. نوشتن محتوا

```markdown
# عنوان

توضیحات...

## مثال

\`\`\`python
# کد نمونه
\`\`\`
```

## 🎨 تنظیمات ظاهری

### تغییر رنگ اصلی

فایل `src/css/custom.css` را ویرایش کنید:

```css
:root {
  --ifm-color-primary: #2563eb;  /* رنگ دلخواه */
  /* ... */
}
```

### تغییر فونت

فونت فعلی: **Vazirmatn**

برای تغییر، در `src/css/custom.css`:

```css
@import url('لینک-فونت-جدید');

:root {
  --ifm-font-family-base: 'نام-فونت', sans-serif;
}
```

## 🌐 استقرار (Deployment)

### استقرار در GitHub Pages

1. در `docusaurus.config.js`:
```javascript
url: 'https://username.github.io',
baseUrl: '/repo-name/',
organizationName: 'username',
projectName: 'repo-name',
```

2. اجرای دستور:
```bash
npm run deploy
```

### استقرار در Vercel

1. Push کردن کد به GitHub
2. وصل کردن repository در Vercel
3. Build Command: `npm run build`
4. Output Directory: `build`

### استقرار در Netlify

1. Push کردن کد به GitHub
2. وصل کردن repository در Netlify
3. Build Command: `npm run build`
4. Publish Directory: `build`

## 🔧 تنظیمات مهم

### تغییر Base URL

اگر سایت در یک subdirectory قرار دارد:

```javascript
// docusaurus.config.js
baseUrl: '/docs/',  // مثلاً: site.com/docs/
```

### غیرفعال کردن Blog

Blog از قبل غیرفعال است:

```javascript
blog: false,
```

### تنظیمات SEO

در `docusaurus.config.js`:

```javascript
title: 'عنوان سایت',
tagline: 'توضیح کوتاه',
favicon: 'img/favicon.ico',
```

## 📚 منابع مفید

- [مستندات Docusaurus](https://docusaurus.io)
- [راهنمای Markdown](https://www.markdownguide.org)
- [فونت Vazirmatn](https://github.com/rastikerdar/vazirmatn)

## 🐛 رفع مشکلات رایج

### مشکل: صفحه خالی نمایش می‌دهد
✅ مطمئن شوید `src/pages/index.js` وجود دارد

### مشکل: فونت فارسی نمایش داده نمی‌شود
✅ اینترنت را چک کنید (فونت از Google Fonts لود می‌شود)

### مشکل: خطای Build
✅ پوشه `node_modules` و `package-lock.json` را حذف و دوباره `npm install` کنید

### مشکل: تغییرات نمایش داده نمی‌شوند
✅ Cache را پاک کنید:
```bash
npm run clear
npm start
```

## 💡 نکات

1. **فایل‌های Markdown**: از UTF-8 استفاده کنید
2. **تصاویر**: در `static/img/` قرار دهید
3. **لینک‌ها**: از مسیر نسبی استفاده کنید: `/docs/intro`
4. **کدها**: از syntax highlighting استفاده کنید

## 📧 پشتیبانی

برای سوالات و مشکلات:
- GitHub Issues
- Email: support@ham-iran.ir

---

ساخته شده با ❤️ برای توسعه‌دهندگان ایرانی

