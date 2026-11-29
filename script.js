// Gambar yang filenya belum ada
function tandai(img) {
  var slide = img.closest('.slide'), cert = img.closest('.cert'), zoom = img.closest('.czoom');
  if (slide) {
    slide.hidden = true;
    var s = slide.closest('.slider');
    if (s && s._update) s._update();
  } else if (cert) {
    cert.hidden = true;
  } else if (zoom) {
    zoom.hidden = true;
  } else if (img.parentNode) {
    img.parentNode.classList.add('empty');
  }
}
document.querySelectorAll('.shot img, .ph img, .gallery img, .slide img, .cert img, .czoom img').forEach(function (img) {
  img.addEventListener('error', function () { tandai(img); });
  if (img.complete && img.naturalWidth === 0) tandai(img);
});

// Tahun otomatis di footer
var tahun = document.getElementById('tahun');
if (tahun) tahun.textContent = new Date().getFullYear();

// Menu aktif mengikuti bagian yang sedang dibaca
var tautan = document.querySelectorAll('.top a');
var pengamat = new IntersectionObserver(function (daftar) {
  daftar.forEach(function (e) {
    if (e.isIntersecting) {
      tautan.forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('header[id], section[id]').forEach(function (s) { pengamat.observe(s); });

// Tombol salin email (dengan cadangan ke mailto jika clipboard gagal)
var salin = document.getElementById('salin');
if (salin) {
  var label = salin.querySelector('span');
  salin.addEventListener('click', function () {
    var teks = salin.dataset.email;
    var selesai = function () {
      label.textContent = 'Email tersalin';
      setTimeout(function () { label.textContent = 'Salin email'; }, 2000);
    };
    var cadangan = function () { window.location.href = 'mailto:' + teks; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(selesai).catch(cadangan);
    } else {
      cadangan();
    }
  });
}

// Slider tangkapan layar
var kurangiGerak = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var perilaku = kurangiGerak ? 'auto' : 'smooth';
document.querySelectorAll('.slider').forEach(function (s) {
  var track = s.querySelector('.track');
  var dots = s.querySelector('.dots');
  var prev = s.querySelector('.prev');
  var next = s.querySelector('.next');
  function tandaiTitik() {
    var i = Math.round(track.scrollLeft / (track.clientWidth || 1));
    Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('on', k === i); });
  }
  function perbarui() {
    var tampil = Array.prototype.filter.call(track.children, function (x) { return !x.hidden; });
    var n = tampil.length;
    s.classList.toggle('empty', n === 0);
    dots.removeAttribute('aria-hidden');
    dots.innerHTML = '';
    tampil.forEach(function (sl, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Tampilkan gambar ' + (i + 1) + ' dari ' + n);
      var im = document.createElement('img');
      im.src = sl.querySelector('img').getAttribute('src');
      im.alt = '';
      b.appendChild(im);
      b.addEventListener('click', function () {
        track.scrollTo({ left: i * track.clientWidth, behavior: perilaku });
      });
      dots.appendChild(b);
    });
    prev.hidden = next.hidden = dots.hidden = n < 2;
    tandaiTitik();
  }
  s._update = perbarui;
  next.addEventListener('click', function () {
    var akhir = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    track.scrollTo({ left: akhir ? 0 : track.scrollLeft + track.clientWidth, behavior: perilaku });
  });
  prev.addEventListener('click', function () {
    var awal = track.scrollLeft <= 2;
    track.scrollTo({ left: awal ? track.scrollWidth : track.scrollLeft - track.clientWidth, behavior: perilaku });
  });
  track.addEventListener('scroll', tandaiTitik, { passive: true });
  window.addEventListener('resize', tandaiTitik);
  perbarui();
});

// Perbesar gambar: slider, sertifikat, dan kartu .shot
var viewer = document.getElementById('viewer');
if (viewer) {
  var besar = viewer.querySelector('img');
  var buka = function (src, alt) {
    besar.src = src;
    besar.alt = alt || '';
    viewer.showModal();
  };
  document.querySelectorAll('button[data-src]').forEach(function (b) {
    b.addEventListener('click', function () { buka(b.dataset.src, b.dataset.alt); });
  });
  document.querySelectorAll('.shot').forEach(function (f) {
    var im = f.querySelector('img');
    if (!im) return;
    var klik = function () {
      if (f.classList.contains('empty')) return;
      buka(im.getAttribute('src'), im.alt);
    };
    f.tabIndex = 0;
    f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'Perbesar: ' + (im.alt || 'gambar'));
    f.addEventListener('click', klik);
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); klik(); }
    });
  });
  viewer.addEventListener('click', function () { viewer.close(); });
}

// -------------------------------------------------------------
// MODERN UI INTERACTIONS
// -------------------------------------------------------------

// 1. Toast Notification Utility
function showToast(text) {
  var toast = document.getElementById('toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.innerHTML = '✨ ' + text;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2500);
}

// Intercept link email untuk toast feedback
document.querySelectorAll('a[href^="mailto:"]').forEach(function(el) {
  el.addEventListener('click', function() {
    showToast('Membuka aplikasi email ke agilsaidr@gmail.com');
  });
});

// 2. Filter Kategori Proyek
var filterBtns = document.querySelectorAll('.f-btn');
var projectCards = document.querySelectorAll('.card[data-category]');

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');

    var filter = btn.getAttribute('data-filter');
    projectCards.forEach(function (card) {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });

    // Update slider di dalam kartu yang baru tampil
    document.querySelectorAll('.slider').forEach(function(s) {
      if (s._update) s._update();
    });
  });
});

// 3. Mouse Spotlight Glow Effect (Mengikuti kursor pada kartu)
if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.card, .award, .cert').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });
}

// 4. Scroll Reveal Animations (Native IntersectionObserver)
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('section, .hero, .card, .award, .cert').forEach(function (el) {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
