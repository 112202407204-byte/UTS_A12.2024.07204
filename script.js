/* =====================================================
   BIG ALI EXPRESS — Script Utama
   Fitur:
   - Light/Dark mode sinkron semua halaman
   - Simpan preferensi di localStorage
   - Global search antar halaman
   - Highlight hasil pencarian
   - Scroll ke section (#hash)
   - FAQ toggle
   ===================================================== */

(() => {

  /* -------------------- THEME TOGGLE -------------------- */
  const themeButtons = document.querySelectorAll('.theme-btn');

  // Terapkan tema yang tersimpan
  function applySavedTheme() {
    const savedTheme = localStorage.getItem('bigali_theme') || 'light';
    document.body.classList.toggle('dark', savedTheme === 'dark');

    themeButtons.forEach(btn => {
      btn.textContent = savedTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
  }

  // Ganti tema (dipanggil saat tombol diklik)
  function toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('bigali_theme', isDark ? 'dark' : 'light');

    themeButtons.forEach(btn => {
      btn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
  }

  // Pasang event listener
  themeButtons.forEach(btn => btn.addEventListener('click', toggleTheme));

  // Jalankan saat awal load
  applySavedTheme();



  /* -------------------- SEARCH SISTEM -------------------- */
  const siteMap = [
    { page: 'index.html', section: '', keys: ['home','beranda','utama','welcome'] },
    { page: 'menu.html', section: 'rice', keys: ['rice','nasi','nasi goreng','rice box'] },
    { page: 'menu.html', section: 'chicken', keys: ['chicken','ayam','grill','grilled','chicken grill'] },
    { page: 'menu.html', section: 'pasta', keys: ['pasta','spaghetti','mac','mac and cheese'] },
    { page: 'menu.html', section: 'dessert', keys: ['dessert','french toast','milo','kaya','pisang','cake','penutup'] },
    { page: 'about.html', section: '', keys: ['about','tentang','profil','sejarah','profile'] },
    { page: 'faq.html', section: '', keys: ['faq','pertanyaan','bantuan','tanya'] },
    { page: 'contact.html', section: '', keys: ['contact','kontak','hubungi','alamat','telepon','email'] },
    { page: 'promo.html', section: '', keys: ['promo','diskon','offer','promosi','special'] }
  ];

  // Temukan tujuan pencarian
  function findDestination(query) {
    const q = query.toLowerCase().trim();
    if (!q) return null;

    // exact
    for (let s of siteMap) for (let k of s.keys) if (k === q) return s;
    // partial
    for (let s of siteMap) for (let k of s.keys) if (k.includes(q) || q.includes(k)) return s;
    // fallback
    for (let s of siteMap) for (let k of s.keys) if (q.indexOf(k) >= 0 || k.indexOf(q) >= 0) return s;
    return null;
  }

  // Elemen pencarian
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  if (searchBtn && searchInput) {
    const doSearch = () => {
      const q = searchInput.value.trim();
      if (!q) { alert('Masukkan kata kunci pencarian 🔍'); return; }

      const dest = findDestination(q);
      if (dest) {
        const url = dest.section
          ? `${dest.page}?q=${encodeURIComponent(q)}#${dest.section}`
          : `${dest.page}?q=${encodeURIComponent(q)}`;
        window.location.href = url;
      } else {
        window.location.href = `menu.html?q=${encodeURIComponent(q)}`;
      }
    };

    searchBtn.addEventListener('click', doSearch);
    searchInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') doSearch();
    });
  }



  /* -------------------- LOAD EFFECTS -------------------- */
  window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q && searchInput) searchInput.value = q;

    // Scroll ke hash (section)
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const old = el.style.boxShadow;
          el.style.boxShadow = '0 0 0 6px rgba(184,59,59,0.12)';
          setTimeout(() => (el.style.boxShadow = old), 1400);
        }, 200);
      }
    }

    // Highlight kata pencarian
    if (q) {
      const qLow = q.toLowerCase();
      const nodes = document.querySelectorAll('h1,h2,h3,h4,p,li,span,a,div');
      let first = null;
      nodes.forEach(n => {
        if (n.children.length === 0 && n.textContent.toLowerCase().includes(qLow)) {
          n.innerHTML = n.textContent.replace(
            new RegExp(q, 'ig'),
            m => `<mark class="site-highlight">${m}</mark>`
          );
          if (!first) first = n;
        }
      });
      if (first) setTimeout(() => first.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
    }
  });



  /* -------------------- FAQ TOGGLE -------------------- */
  document.addEventListener('click', e => {
    const item = e.target.closest('.faq-item');
    if (!item) return;
    const p = item.querySelector('p');
    const open = p.style.display === 'block';
    document.querySelectorAll('.faq-item p').forEach(x => (x.style.display = 'none'));
    p.style.display = open ? 'none' : 'block';
  });

})();
