// 1. دالة التمرير السلس للأقسام وإغلاق قائمة الجوال تلقائياً عند الاختيار
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }

  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.add('hidden');
    iconMenu.classList.remove('hidden');
    iconClose.classList.add('hidden');
  }
}

// 2. دالة فتح وإغلاق قائمة الجوال وتبديل الأيقونات
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
  document.getElementById('icon-menu').classList.toggle('hidden');
  document.getElementById('icon-close').classList.toggle('hidden');
}

// 3. دالة إرسال نموذج حجز الموعد وإظهار رسالة التأكيد
function submitAppointment(event) {
  event.preventDefault();
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('booking-success');

  form.classList.add('hidden');
  successBox.classList.remove('hidden');
  successBox.style.display = 'grid';
}

// 4. دالة إعادة تعيين النموذج لحجز موعد جديد
function resetBooking() {
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('booking-success');

  form.reset();
  form.classList.remove('hidden');
  successBox.classList.add('hidden');
  successBox.style.display = '';
}

// 5. دالة تحديث السنة الحالية في حقوق النشر
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 6. دالة فتح موقع العيادة في خرائط جوجل
function openMap(event) {
  event.preventDefault();
  const address = encodeURIComponent("حي العريض المدينة المنورة");
  const domain = ["maps", "google", "com"].join(".");
  const path = ["", "?q="].join("/");
  window.open("https://" + domain + path + address, "_blank");
}