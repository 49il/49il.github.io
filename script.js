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