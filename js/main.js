/* الوطنية للألمنيوم — سلوك الصفحة
   1) قائمة الجوال  2) ظهور العناصر عند التمرير
   3) عدّادات الأرقام  4) تحقق نموذج عرض السعر */

// ---------- 1) قائمة الجوال ----------
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

mainNav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// ---------- 2) ظهور العناصر عند التمرير ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---------- 3) عدّادات الأرقام ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateCount(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion) { el.textContent = target.toLocaleString('ar-EG'); return; }
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('ar-EG');
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stat-num').forEach((el) => statObserver.observe(el));

// ---------- 4) تحقق نموذج عرض السعر ----------
const form = document.getElementById('quoteForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.className = 'form-msg';
  let valid = true;

  const name = form.elements.name;
  const phone = form.elements.phone;
  const type = form.elements.type;

  [name, phone, type].forEach((f) => f.classList.remove('invalid'));

  if (name.value.trim().length < 3) { name.classList.add('invalid'); valid = false; }
  if (!/^[+\d][\d\s-]{7,}$/.test(phone.value.trim())) { phone.classList.add('invalid'); valid = false; }
  if (!type.value) { type.classList.add('invalid'); valid = false; }

  if (!valid) {
    msg.textContent = 'يرجى تعبئة الحقول المحددة بشكل صحيح.';
    msg.classList.add('err');
    return;
  }

  // موقع تجريبي: لا يوجد خادم — نعرض رسالة نجاح فقط
  msg.textContent = 'تم استلام طلبك! سنتواصل معك خلال يوم عمل.';
  msg.classList.add('ok');
  form.reset();
});

// ---------- سنة التذييل ----------
document.getElementById('year').textContent = new Date().getFullYear();
