import $ from 'jquery';
import Swiper from 'swiper';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import ScrollReveal from 'scrollreveal';

$('#header').addClass('hoge');

// KVのSwiper初期化
new Swiper('.Kv .swiper', {
  modules: [Autoplay, EffectFade],
  effect: 'fade',
  fadeEffect: {
    crossFade: true
  },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
    pauseOnMouseEnter: false
  },
  loop: true,
  speed: 2000,
  allowTouchMove: false
});

// ギャラリーの自動切り替え
const galleryItems = document.querySelectorAll('.Gallery .list li');
let currentIndex = 0;

if (galleryItems.length > 0) {
  setInterval(() => {
    galleryItems[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % galleryItems.length;
    galleryItems[currentIndex].classList.add('active');
  }, 3000); // 3秒ごとに切り替え
}

// ギャラリーのSwiper初期化
new Swiper('.Gallery .swiper', {
  modules: [Autoplay, EffectFade],
  effect: 'fade',
  fadeEffect: {
    crossFade: true
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
    pauseOnMouseEnter: false
  },
  loop: true,
  speed: 2000,
  allowTouchMove: false // タッチ操作で止まらないようにする
});

// スムーススクロール
document.querySelectorAll('.Info a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ScrollReveal初期化
const sr = ScrollReveal({
  origin: 'bottom',
  distance: '60px',
  duration: 1000,
  delay: 200,
  easing: 'ease-out',
  reset: false,
  opacity: 0
});

// 各セクションにアニメーションを適用（KVは除外）
sr.reveal('.Title', { delay: 300 });
sr.reveal('.Ambassador .title', { delay: 300 });
sr.reveal('.Ambassador .text', { delay: 400 });
sr.reveal('.Movie', { delay: 300 });
sr.reveal('.Concept .title', { delay: 300 });
sr.reveal('.Concept .text', { delay: 400 });
sr.reveal('.Concept .slider-wrapper', { delay: 500 });
sr.reveal('.Lineup .SectionTitle', { delay: 300 });
sr.reveal('.Lineup .list li', {
  interval: 200,
  delay: 400
});
sr.reveal('.Gallery', { delay: 300 });
sr.reveal('.banner', { delay: 300 });
sr.reveal('.Contact .SectionTitle', { delay: 300 });
sr.reveal('.Contact .button', { delay: 400 });
sr.reveal('.Footer', { delay: 300 });

// Interview ページのアニメーション
// ヘッダー
sr.reveal('.Interview .Header .logo', { delay: 100 });
sr.reveal('.Interview .Header .title', { delay: 200 });
sr.reveal('.Interview .Header .name', { delay: 300 });

// KVセクション
sr.reveal('.Interview .Body .kv .image', { delay: 200 });
sr.reveal('.Interview .Body .kv .name', { delay: 300 });

// コンテンツの各要素
sr.reveal('.Interview .Body .content .text', {
  interval: 150,
  delay: 200
});

sr.reveal('.Interview .Body .content .image2col', {
  interval: 200,
  delay: 250
});

sr.reveal('.Interview .Body .content .image1col', { delay: 250 });

sr.reveal('.Interview .Body .content figure', { delay: 250 });

// プロフィール（塊で表示）
sr.reveal('.Interview .Body .content .profile', { delay: 200 });

// ロゴとボタン
sr.reveal('.Interview .Body .content .logo', { delay: 200 });
sr.reveal('.Interview .Body .content .buttons .button', {
  interval: 100,
  delay: 250
});

// コンタクト
sr.reveal('.Interview .Body .content .contact .SectionTitle', { delay: 200 });
sr.reveal('.Interview .Body .content .contact .button', { delay: 300 });

// フッター
sr.reveal('.Interview_footer', { delay: 200 });
