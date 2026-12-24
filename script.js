/* =========================================================
   1. دالة التمرير الناعم والتنقل السلس وإغلاق قائمة الجوال
   ========================================================= */
function smoothScrollTo(targetPosition, duration = 900) {
  const startPosition = window.scrollY;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    // معادلة التباطؤ التدريجي الناعم (Ease-in-out)
    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, startPosition + distance * ease);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

function scrollToSection(id) {
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  if (mobileMenu) mobileMenu.classList.add('hidden');
  if (iconMenu) iconMenu.classList.remove('hidden');
  if (iconClose) iconClose.classList.add('hidden');

  setTimeout(function() {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 130;
      const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      smoothScrollTo(top, 1200);
    }
  }, 150);
}
/* ==================================================
   2. دالة فتح وإغلاق قائمة الجوال وتبديل الأيقونات
   ================================================== */
   function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
  document.getElementById('icon-menu').classList.toggle('hidden');
  document.getElementById('icon-close').classList.toggle('hidden');
}

/* ===================================================================
   3. دالة إرسال نموذج حجز الموعد إلى واتساب وإظهار رسالة التأكيد
   =================================================================== */
   function submitAppointment(event) {
  event.preventDefault();
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('booking-success');

  // جلب البيانات التي أدخلها المريض في الحقول
  const inputs = form.querySelectorAll('input, select, textarea');
  const name = inputs[0]?.value || 'غير محدد';
  const phone = inputs[1]?.value || 'غير محدد';
  const service = inputs[2]?.value || 'غير محدد';
  const date = inputs[3]?.value || 'غير محدد';
  const notes = inputs[4]?.value || 'لا توجد ملاحظات';

  // رقم واتساب العيادة بصيغة دولية بدون + أو أصفار (استبدله برقم العيادة الفعلي)
  const clinicWhatsApp = "966593093795";

  // تنسيق رسالة الحجز
  const message = 
    `مرحباً عيادات الزيتونة الذهبية، أرغب في حجز موعد:\n\n` +
    `👤 *الاسم:* ${name}\n` +
    `📱 *رقم الجوال:* ${phone}\n` +
    `🦷 *الخدمة:* ${service}\n` +
    `📅 *التاريخ:* ${date}\n` +
    `📝 *ملاحظات:* ${notes}`;

  // فتح واتساب بالرسالة الجاهزة
  window.location.href = `whatsapp://send?phone=${clinicWhatsApp}&text=${encodeURIComponent(message)}`;

  // إظهار رسالة النجاح في الصفحة
  form.classList.add('hidden');
  successBox.classList.remove('hidden');
  successBox.style.display = 'grid';
}
/* =============================================
   4. دالة إعادة تعيين النموذج لحجز موعد جديد
   ============================================= */
function resetBooking() {
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('booking-success');

  form.reset();
  form.classList.remove('hidden');
  successBox.classList.add('hidden');
  successBox.style.display = '';
}

/* =========================================
   5. دالة تحديث السنة الحالية في حقوق النشر
   ========================================= */
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
/* =========================================
   6. دالة فتح موقع العيادة في خرائط جوجل
   ========================================= */
function openMap(event) {
  event.preventDefault();
  const address = encodeURIComponent("حي العريض المدينة المنورة");
  const domain = ["maps", "google", "com"].join(".");
  const path = ["", "?q="].join("/");
  window.open("https://" + domain + path + address, "_blank");
}

/* ================================================
   7. دالة فتح محادثة واتساب مباشرة برقم العيادة
   ================================================ */
function openWhatsApp(event) {
  event.preventDefault();
  const phone = "966593093795";
  const host = ["api", "whatsapp", "com"].join(".");
  const query = ["send?phone=", phone].join("");
  window.location.href = "https://" + host + "/" + query;
}
/* =========================================
   8. دالة تفعيل وإلغاء الوضع الداكن بمرور الماوس
   ========================================= */
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// استعادة وضع الإضاءة المحفوظ تلقائياً عند فتح الموقع
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

/* =========================================================
   9. ضبط مكان التمرير الناعم عند الانتقال من صفحة لأخرى
   ========================================================= */
window.addEventListener("load", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const sectionId = urlParams.get("section") || window.location.hash.substring(1);

  if (sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      setTimeout(() => {
        const headerOffset = 130;
        const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
        smoothScrollTo(top, 1200);
      }, 150);
    }
  }
});