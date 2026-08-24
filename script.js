document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     ⚙️ কনফিগারেশন — এখানে আপনার তথ্য বসান
  --------------------------------------------------------- */
  const CONFIG = {
    whatsappNumber: '+8801986964788',   // দেশের কোড সহ, যেমন: 8801712345678
    imoNumber: '+8801986964788',        // দেশের কোড সহ
    // আপনার গুগল ম্যাপ শেয়ার লিংক থেকে "Embed a map" এর src পেয়ে এখানে বসান
    mapEmbedSrc: 'https://www.google.com/maps?q=24.5075478,90.7518979&output=embed'
  };

  const mapFrame = document.getElementById('coverageMap');
  if (mapFrame && CONFIG.mapEmbedSrc) {
    mapFrame.src = CONFIG.mapEmbedSrc;
  }

  /* ---------------------------------------------------------
     🌐 ভাষা পরিবর্তন (বাংলা / English)
  --------------------------------------------------------- */
  const langBtn = document.getElementById('langBtn');
  const langBtnText = document.getElementById('langBtnText');
  const langDropdown = document.getElementById('langDropdown');
  const langSwitch = document.querySelector('.lang-switch');

  const applyLang = (lang) => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-bn]').forEach(el => {
      const val = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-bn');
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('[data-bn-placeholder]').forEach(el => {
      const val = lang === 'en' ? el.getAttribute('data-en-placeholder') : el.getAttribute('data-bn-placeholder');
      if (val !== null) el.setAttribute('placeholder', val);
    });
    langBtnText.textContent = lang === 'en' ? 'English' : 'বাংলা';
    document.body.style.textAlign = lang === 'en' ? 'left' : 'right';
    localStorage.setItem('rswifi-lang', lang);
  };

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langSwitch.classList.toggle('open');
    langBtn.setAttribute('aria-expanded', langSwitch.classList.contains('open'));
  });
  document.addEventListener('click', () => langSwitch.classList.remove('open'));
  langDropdown.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLang(btn.getAttribute('data-lang'));
      langSwitch.classList.remove('open');
    });
  });

  // সংরক্ষিত ভাষা থাকলে প্রয়োগ করুন, নাহলে ডিফল্ট বাংলা থাকবে
  const savedLang = localStorage.getItem('rswifi-lang');
  if (savedLang) applyLang(savedLang);

  /* ---------------------------------------------------------
     📱 মোবাইল মেনু
  --------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    const expanded = mainNav.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', expanded);
  });
  mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mainNav.classList.remove('open'));
  });

  /* ---------------------------------------------------------
     💬 রিচার্জ মোডাল (IMO / WhatsApp)
  --------------------------------------------------------- */
  const modal = document.getElementById('rechargeModal');
  const modalClose = document.getElementById('modalClose');
  const modalPackageName = document.getElementById('modalPackageName');
  const whatsappLink = document.getElementById('whatsappLink');
  const imoLink = document.getElementById('imoLink');

  document.querySelectorAll('.btn-recharge').forEach(btn => {
    btn.addEventListener('click', () => {
      const packageName = btn.getAttribute('data-package') || '';
      modalPackageName.textContent = packageName;

      const currentLang = document.documentElement.lang === 'en' ? 'en' : 'bn';
      const message = currentLang === 'en'
        ? `Hi, I want to recharge the "${packageName}" package.`
        : `আসসালামু আলাইকুম, আমি "${packageName}" প্যাকেজটি রিচার্জ করতে চাই।`;

      whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      imoLink.href = `imo://chat?phone=${CONFIG.imoNumber}`;

      modal.classList.add('active');
    });
  });

  const closeModal = () => modal.classList.remove('active');
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------------------------------------------------------
     📝 সাইন-আপ ফর্ম (ডেমো সাবমিশন)
  --------------------------------------------------------- */
  const signupForm = document.getElementById('signupForm');
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const currentLang = document.documentElement.lang === 'en' ? 'en' : 'bn';
    alert(currentLang === 'en'
      ? 'Thank you! We will contact you shortly.'
      : 'ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো।');
    signupForm.reset();
  });

  /* ---------------------------------------------------------
     📅 ফুটার — বর্তমান বছর
  --------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     🎯 হেডার — স্ক্রল হলে ছায়া যোগ
  --------------------------------------------------------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(11,42,32,.08)' : 'none';
  });

});
