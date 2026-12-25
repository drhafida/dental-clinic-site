# Testing & Fixes Log (ملاحظات الاختبار والإصلاحات)

## 1. Responsive Design Testing (اختبار التجاوب)
- **Observation:** Tested the website across desktop and mobile screen widths. On mobile screens, the navigation links initially took too much space.
- **Fix:** Added CSS Media Queries (`@media (min-width: 768px)`) and a JavaScript mobile menu toggle (`toggleMenu()`) to collapse the navigation cleanly on smaller screens.

## 2. Form Validation Testing (اختبار نموذج الحجز)
- **Observation:** Default browser validation messages appeared in English, which did not match the Arabic interface, and submitting the form reloaded the page.
- **Fix:** Added `event.preventDefault()` inside `submitAppointment()` to handle submissions dynamically without reloading, and added custom Arabic validation messages (`يرجى تعبئة هذا الحقل`).

## 3. Performance & Lighthouse Testing (اختبار الأداء و Lighthouse)

- **Observation:** Ran Google Lighthouse and PageSpeed Insights audits. Achieved **100/100** in Accessibility, Best Practices, and SEO. In local Chrome DevTools Lighthouse, Performance initially scored **86** due to a third-party antivirus script (`kaspersky-labs.com`) injected by the local machine and an image sizing notice for `reception.webp`.
- **Fix:** Verified the live production site using **Google PageSpeed Insights** (Mobile & Desktop) to eliminate local extension interference, achieving **100/100 across all 4 metrics**. Used compressed `.webp` images and clean semantic HTML/CSS for fast loading.

![نتيجة اختبار Lighthouse 100/100](lighthouse-score.png)
