# reliciuss
﻿<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Roll.icious - Spring roll segar, sehat, dan lezat. Pesan sekarang via WhatsApp." />
  <title>Roll.icious | Spring Roll Segar & Lezat</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <!-- Header / Navbar -->
  <header class="site-header" id="site-header">
    <nav class="nav container">
      <a class="brand" href="#beranda" aria-label="Roll.icious beranda">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="14" stroke="currentColor" stroke-width="1.5"/>
            <path d="M9 18c2.5-1 4.5-4 7-4s4.5 3 7 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M10 14.5c2-1 4-3.5 6-3.5s4 2.5 6 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M8 16.5h16" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
          </svg>
        </span>
        <span class="brand-name">Roll<span class="brand-accent">.icious</span></span>
      </a>

      <button class="nav-toggle" id="nav-toggle" aria-label="Buka menu" aria-expanded="false" aria-controls="nav-menu">
        <span></span><span></span><span></span>
      </button>

      <ul class="nav-menu" id="nav-menu">
        <li><a class="nav-link" href="#beranda">Beranda</a></li>
        <li><a class="nav-link" href="#menu">Menu</a></li>
        <li><a class="nav-link" href="#keunggulan">Keunggulan</a></li>
        <li><a class="nav-link nav-link-cta" href="#kontak">Kontak</a></li>
      </ul>
    </nav>
  </header>

  <!-- Hero / Banner -->
  <section class="hero" id="beranda">
    <div class="hero-media" aria-hidden="true">
      <img
        src="https://images.pexels.com/photos/6646034/pexels-photo-6646034.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt=""
        class="hero-img"
        fetchpriority="high"
        decoding="async"
      />
      <div class="hero-overlay"></div>
    </div>
    <div class="hero-content container">
      <p class="eyebrow hero-eyebrow">
        <span class="eyebrow-line" aria-hidden="true"></span>
        Fresh &amp; Homemade
      </p>
      <h1 class="hero-title">
        Segar di Setiap
        <span class="hero-title-highlight">Gulungan.</span>
      </h1>
      <p class="hero-desc">
        Spring roll buatan rumahan dengan isian berkualitas, dibungkus rapi, dan disajikan segar. 
        Camilan sehat yang bikin nagih di setiap gigitan.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#menu">
          Lihat Menu
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="vertical-align:-3px;margin-left:6px">
            <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
        <a class="btn btn-ghost" href="https://wa.me/6283126646696?text=Halo%20Roll.icious%2C%20saya%20mau%20tanya%20menu%20spring%20roll." target="_blank" rel="noopener noreferrer">
          Pesan via WhatsApp
        </a>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-num">100%</span>
          <span class="stat-label">Bahan Segar</span>
        </div>
        <div class="stat-divider" aria-hidden="true"></div>
        <div class="stat">
          <span class="stat-num">3</span>
          <span class="stat-label">Varian Rasa</span>
        </div>
        <div class="stat-divider" aria-hidden="true"></div>
        <div class="stat">
          <span class="stat-num">Homemade</span>
          <span class="stat-label">Dibuat dengan Cinta</span>
        </div>
      </div>
    </div>
    <a class="scroll-hint" href="#menu" aria-label="Gulir ke menu">
      <span>Scroll</span>
      <svg width="16" height="24" viewBox="0 0 16 24" fill="none" aria-hidden="true">
        <path d="M8 4v14m0 0 4-4m-4 4-4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      </svg>
    </a>
  </section>

  <!-- Keunggulan -->
  <section class="features" id="keunggulan" aria-label="Keunggulan kami">
    <div class="container">
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M12 3c-4.5 0-8 3-8 7 0 5.5 8 11 8 11s8-5.5 8-11c0-4-3.5-7-8-7Z"/>
              <path d="M9 10.5c.5-1.5 1.8-2.5 3-2.5s2.5 1 3 2.5" stroke-linecap="round"/>
            </svg>
          </div>
          <h3 class="feature-title">Selalu Segar</h3>
          <p class="feature-text">Dibuat dari sayuran dan bahan pilihan yang segar setiap hari.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M4 12h16M7 8h10M9 16h6" stroke-linecap="round"/>
              <rect x="3" y="5" width="18" height="14" rx="3"/>
            </svg>
          </div>
          <h3 class="feature-title">Porsi Pas</h3>
          <p class="feature-text">Isian melimpah dan dibungkus rapi, pas untuk camilan atau teman makan.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h3 class="feature-title">Pesan Mudah</h3>
          <p class="feature-text">Tinggal klik tombol beli, langsung terhubung ke WhatsApp kami.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Menu / Etalase Produk -->
  <section class="menu section" id="menu">
    <div class="container">
      <div class="section-head section-head-center">
        <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Menu Kami<span class="eyebrow-line" aria-hidden="true"></span></p>
        <h2 class="section-title">Pilih Spring Roll <span class="text-accent">Favoritmu</span></h2>
        <p class="section-desc">Tiga varian rasa yang dibuat fresh, siap menemani harimu. Pilih yang kamu suka dan pesan sekarang!</p>
      </div>

      <div class="product-grid">
        <!-- Produk 1 -->
        <article class="product-card">
          <div class="product-media">
            <img
              src="https://images.pexels.com/photos/6646024/pexels-photo-6646024.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Spring Roll Sayur berisi selada, wortel, timun, dan kol ungu"
              class="product-img"
              loading="lazy"
              decoding="async"
            />
            <span class="product-badge">Favorit Sehat</span>
          </div>
          <div class="product-body">
            <p class="product-tag">Sayuran Segar</p>
            <h3 class="product-name">Spring Roll Sayur</h3>
            <p class="product-desc">Isian full sayur segar (selada, wortel, timun, kol ungu) dengan saus cocol yang bikin makin nikmat.</p>
            <div class="product-footer">
              <span class="product-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="vertical-align:-2px"><path d="M20 6 9 17l-5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Fresh &amp; renyah
              </span>
              <a
                class="btn btn-buy"
                href="https://wa.me/6283126646696?text=Halo%20Roll.icious%2C%20saya%20mau%20pesan%20*Spring%20Roll%20Sayur*.%20Apakah%20masih%20tersedia%3F"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Beli Spring Roll Sayur via WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Beli
              </a>
            </div>
          </div>
        </article>

        <!-- Produk 2 -->
        <article class="product-card">
          <div class="product-media">
            <img
              src="https://images.pexels.com/photos/6646069/pexels-photo-6646069.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Spring Roll Ayam Suwir Pedas dengan isian ayam berbumbu pedas, selada, dan wortel"
              class="product-img"
              loading="lazy"
              decoding="async"
            />
            <span class="product-badge badge-spicy">Pedas Nampol</span>
          </div>
          <div class="product-body">
            <p class="product-tag">Ayam Suwir</p>
            <h3 class="product-name">Spring Roll Ayam Suwir Pedas</h3>
            <p class="product-desc">Ayam suwir berbumbu pedas yang gurih, dipadukan dengan selada dan wortel segar. Cocok buat pecinta pedas!</p>
            <div class="product-footer">
              <span class="product-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="vertical-align:-2px"><path d="M12 8v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.8"/></svg>
                Bikin nagih
              </span>
              <a
                class="btn btn-buy"
                href="https://wa.me/6283126646696?text=Halo%20Roll.icious%2C%20saya%20mau%20pesan%20*Spring%20Roll%20Ayam%20Suwir%20Pedas*.%20Apakah%20masih%20tersedia%3F"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Beli Spring Roll Ayam Suwir Pedas via WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Beli
              </a>
            </div>
          </div>
        </article>

        <!-- Produk 3 -->
        <article class="product-card">
          <div class="product-media">
            <img
              src="https://images.pexels.com/photos/6646030/pexels-photo-6646030.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Spring Roll Ayam Suwir Original dengan ayam suwir gurih dan sayuran segar"
              class="product-img"
              loading="lazy"
              decoding="async"
            />
            <span class="product-badge badge-mild">Rasa Original</span>
          </div>
          <div class="product-body">
            <p class="product-tag">Ayam Suwir</p>
            <h3 class="product-name">Spring Roll Ayam Suwir Original</h3>
            <p class="product-desc">Ayam suwir polos tidak pedas dengan sayuran segar. Pilihan pas untuk yang suka rasa gurih lembut dan ringan.</p>
            <div class="product-footer">
              <span class="product-note">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="vertical-align:-2px"><path d="M20 6 9 17l-5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Gurih &amp; lembut
              </span>
              <a
                class="btn btn-buy"
                href="https://wa.me/6283126646696?text=Halo%20Roll.icious%2C%20saya%20mau%20pesan%20*Spring%20Roll%20Ayam%20Suwir%20Original*.%20Apakah%20masih%20tersedia%3F"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Beli Spring Roll Ayam Suwir Original via WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Beli
              </a>
            </div>
          </div>
        </article>
      </div>

      <p class="menu-note">
        <span class="menu-note-icon" aria-hidden="true">&#9432;</span>
        Ingin pesan dalam jumlah banyak? Langsung chat kami di WhatsApp untuk info lebih lanjut.
      </p>
    </div>
  </section>

  <!-- CTA Banner -->
  <section class="cta-banner" aria-label="Ajakan pesan">
    <div class="cta-banner-media" aria-hidden="true">
      <img src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="" class="cta-banner-img" loading="lazy" />
      <div class="cta-banner-overlay"></div>
    </div>
    <div class="container cta-banner-content">
      <p class="eyebrow eyebrow-light"><span class="eyebrow-line" aria-hidden="true"></span>Siap Kirim untuk Kamu</p>
      <h2 class="cta-banner-title">Lagi laper? <br/><span class="hero-title-highlight">Roll.icious</span> aja.</h2>
      <p class="cta-banner-desc">Pesan sekarang dan nikmati spring roll segar yang dibuat khusus untuk kamu.</p>
      <a class="btn btn-primary btn-lg" href="https://wa.me/6283126646696?text=Halo%20Roll.icious%2C%20saya%20mau%20pesan%20spring%20roll." target="_blank" rel="noopener noreferrer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="margin-right:8px">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        Pesan via WhatsApp
      </a>
    </div>
  </section>

  <!-- Footer / Kontak -->
  <footer class="site-footer" id="kontak">
    <div class="container footer-inner">
      <div class="footer-brand-col">
        <a class="brand brand-footer" href="#beranda" aria-label="Roll.icious beranda">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" stroke="currentColor" stroke-width="1.5"/>
              <path d="M9 18c2.5-1 4.5-4 7-4s4.5 3 7 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M10 14.5c2-1 4-3.5 6-3.5s4 2.5 6 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M8 16.5h16" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
            </svg>
          </span>
          <span class="brand-name">Roll<span class="brand-accent">.icious</span></span>
        </a>
        <p class="footer-tagline">Spring roll segar, sehat, dan penuh rasa. Dibuat dengan bahan pilihan untuk kamu.</p>
      </div>

      <div class="footer-nav-col">
        <h4 class="footer-heading">Navigasi</h4>
        <ul class="footer-links">
          <li><a href="#beranda">Beranda</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#keunggulan">Keunggulan</a></li>
          <li><a href="#kontak">Kontak</a></li>
        </ul>
      </div>

      <div class="footer-contact-col">
        <h4 class="footer-heading">Hubungi Kami</h4>
        <ul class="footer-contacts">
          <li>
            <a class="contact-item" href="https://www.instagram.com/roll.iciousid" target="_blank" rel="noopener noreferrer" aria-label="Instagram Roll.icious">
              <span class="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5"/>
                  <circle cx="12" cy="12" r="4.2"/>
                  <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </span>
              <span class="contact-text">
                <span class="contact-label">Instagram</span>
                <span class="contact-value">@roll.iciousid</span>
              </span>
            </a>
          </li>
          <li>
            <a class="contact-item" href="https://wa.me/6283126646696" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Roll.icious">
              <span class="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </span>
              <span class="contact-text">
                <span class="contact-label">WhatsApp</span>
                <span class="contact-value">083126646696</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p class="footer-copy">&copy; 2025 Roll.icious. Semua hak dilindungi.</p>
      <p class="footer-made">Dibuat dengan <span class="heart" aria-label="cinta">&hearts;</span> untuk pecinta spring roll.</p>
    </div>
  </footer>

  <!-- Floating WhatsApp Button -->
  <a
    class="wa-float"
    href="https://wa.me/6283126646696?text=Halo%20Roll.icious%2C%20saya%20mau%20pesan%20spring%20roll."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat WhatsApp Roll.icious"
    title="Pesan via WhatsApp"
  >
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  </a>

  <script src="script.js"></script>
</body>
</html>
