// Font chữ (hỗ trợ tiếng Việt). Muốn đổi font chỉ cần sửa biến --font-* bên dưới
if (!document.getElementById('cover-mobile-fonts')) {
  const fontLink = document.createElement('link');
  fontLink.id = 'cover-mobile-fonts';
  fontLink.rel = 'stylesheet';
  fontLink.href =
    'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600&family=Playfair+Display:wght@600;700&display=swap';
  document.head.append(fontLink);
}

const coverMobileStyles = document.createElement('style');
coverMobileStyles.textContent = `
@media (max-width: 600px), (max-aspect-ratio: 4/5) {
  .cover-screen {
    --font-event: 'Playfair Display', Georgia, serif;   /* LỄ TỐT NGHIỆP */
    --font-message: 'Dancing Script', cursive;          /* Có một lời mời... + slogan */
    --blue: #1a3f9c;
    position: relative;
  }
  .cover-screen .scene-art { object-position: center; }

  /* ===== Lớp mờ trắng phía dưới (nền cho ribbon + slogan) ===== */
  .cover-screen::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 1; /* Hạ z-index xuống để không đè lên tòa nhà và dải băng */
    height: 15%;
    background: linear-gradient(to top,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 100%);
    content: '';
    pointer-events: none;
  }

  /* ===== Tòa nhà ===== */
  .cover-screen .mobile-cover-building-art {
    position: absolute;
    z-index: 2;
    bottom: 10%;
    left: 0;
    display: block;
    width: 100%;
    height: auto;
    pointer-events: none;
  }

  /* ===== Ribbon + hoa ===== */
  .cover-screen .mobile-ribbon-art,
  .cover-screen .mobile-flowers-left-art,
  .cover-screen .mobile-flowers-right-art {
    position: absolute;
    z-index: 3;
    display: block;
    height: auto;
    pointer-events: none;
  }
  .cover-screen .mobile-ribbon-art { bottom: 0%; left: -3%; width: 106%; }
  .cover-screen .mobile-flowers-left-art { display: none; }
  .cover-screen .mobile-flowers-right-art { right: -9%; bottom: -3%; width: 50%; }

  /* ===== Cánh hoa rơi ===== */
  .cover-screen .mobile-petal {
    position: absolute;
    z-index: 2;
    display: block;
    width: clamp(18px, 6.5vw, 26px);
    height: auto;
    pointer-events: none;
  }
  .cover-screen .mobile-petal-1 { top: 4%;  right: 9%;  transform: rotate(25deg); }
  .cover-screen .mobile-petal-2 { top: 13%; right: 1%;  width: clamp(20px, 7vw, 28px); transform: rotate(-20deg); }
  .cover-screen .mobile-petal-3 { top: 46%; left: 10%;  transform: rotate(-35deg); }
  .cover-screen .mobile-petal-4 { top: 52%; right: 2%;  width: clamp(20px, 7vw, 28px); transform: rotate(15deg); }
  .cover-screen .mobile-petal-5 { top: 68%; left: 14%;  width: clamp(16px, 5.5vw, 22px); transform: rotate(40deg); }
  .cover-screen .mobile-petal-6 { top: 60%; right: 9%;  width: clamp(12px, 4vw, 16px); transform: rotate(-50deg); }

  .cover-vignette { background: linear-gradient(180deg, rgba(255, 255, 255, .08), transparent 53%, rgba(255, 255, 255, .08)); }

  /* ===== Nội dung ===== */
  .cover-content {
    position: relative;
    z-index: 4;
    width: 100%;
    min-height: 100svh;
    align-items: center;
    justify-content: flex-start;
    margin: 0;
    padding: max(8svh, env(safe-area-inset-top) + 40px) 22px max(12px, env(safe-area-inset-bottom));
    text-align: center;
  }
  .cover-content .hutech-logo {
    width: clamp(150px, 44vw, 176px);
    margin: 0 0 clamp(10px, 1.8svh, 16px);
  }
  .cap-hero { display: none; }
  .mobile-cover-cap {
    display: block;
    width: clamp(215px, 64vw, 245px);
    height: auto;
    margin: 0 0 -14px;
    filter: drop-shadow(0 4px 7px rgba(10, 52, 101, .2));
  }
  
  /* Ảnh chữ "Thiệp Mời" */
  .cover-content .title-image {
    display: block;
    width: clamp(240px, 70vw, 290px);
    height: auto;
    margin: 0 auto clamp(10px, 1.8svh, 16px);
    filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.7)); 
  }

  /* LỄ TỐT NGHIỆP + 2 đường kẻ ngắn hai bên */
  .cover-event {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    width: 100%;
    margin: 0;
    color: var(--blue);
    font-family: var(--font-event);
    font-size: clamp(22px, 6.5vw, 26px);
    font-weight: 700;
    letter-spacing: .13em;
    white-space: nowrap;
  }
  .cover-event::before,
  .cover-event::after {
    flex: 0 0 clamp(34px, 12vw, 50px);
    width: auto;
    height: 1px;
    border: 0;
    background: var(--blue);
    content: '';
  }

  .mobile-cap-divider {
    display: block;
    width: min(52vw, 210px);
    height: auto;
    margin: clamp(8px, 1.4svh, 12px) 0 clamp(6px, 1svh, 10px);
  }
  .cover-message {
    width: min(250px, 66vw);
    margin: 0 0 clamp(12px, 1.8svh, 16px);
    color: var(--blue);
    font-family: var(--font-message);
    font-size: clamp(21px, 6.2vw, 25px);
    font-weight: 600;
    line-height: 1.35;
    text-wrap: balance;
  }
  .cover-content > .open-button {
    width: clamp(190px, 56vw, 215px);
    min-width: 0;
    min-height: 0;
    margin: 0;
    padding: 0;
    overflow: visible;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    line-height: 0;
  }
  .cover-content > .open-button:hover { transform: translateY(-2px); box-shadow: none; }
  .mobile-open-button-art { display: block; width: 100%; height: auto; }
  .open-button > span,
  .open-button > svg { display: none; }

  /* ===== Slogan góc dưới trái ===== */
  .cover-slogan {
    position: absolute;
    bottom: clamp(16px, 3.5svh, 28px);
    left: clamp(20px, 6.5vw, 32px);
    z-index: 8;
    display: block;
    margin: 0;
    color: #0b3f93;
    font-family: var(--font-message);
    font-size: clamp(25px, 7.4vw, 30px);
    font-style: normal;
    font-weight: 600;
    line-height: 1.2;
    text-align: left;
    text-shadow: none;
    transform: rotate(-6deg);
    transform-origin: left bottom;
  }
  .cover-slogan span {
    position: relative;
    display: inline-block;
    margin-left: .9em;
  }
  .cover-slogan span::after {
    position: absolute;
    right: -1.4em;
    bottom: 0;
    left: 0;
    height: 1px;
    background: currentColor;
    content: '';
    transform: rotate(-3deg);
  }
}
@media (max-height: 700px) and (max-width: 600px) {
  .device-mobile .cover-content { padding-top: max(4svh, env(safe-area-inset-top) + 26px); }
  .device-mobile .cover-content .hutech-logo { margin-bottom: 8px; }
  .device-mobile .mobile-cover-cap { width: clamp(180px, 56vw, 210px); }
  .device-mobile .cover-content .title-image { width: clamp(200px, 60vw, 240px); } 
  .device-mobile .mobile-cover-building-art { bottom: 7%; }
  .device-mobile .mobile-ribbon-art { bottom: -1%; }
}
`;
document.head.append(coverMobileStyles);

export function renderCoverMobile(invitation) {
  const base = import.meta.env.BASE_URL;
  const img = invitation.images;

  const petalList =
    Array.isArray(img.mobilePetals) && img.mobilePetals.length
      ? img.mobilePetals
      : [img.mobilePetal];
  const petals = [1, 2, 3, 4, 5, 6]
    .map(
      (n) =>
        `<img class="mobile-petal mobile-petal-${n}" src="${base}${petalList[(n - 1) % petalList.length]}" alt="" />`
    )
    .join('');

  return `
    <section class="cover-screen device-mobile" aria-labelledby="cover-title-mobile">
      <img class="scene-art" src="${base}${img.mobileScene}" alt="" />
      <img class="mobile-cover-building-art" src="${base}${img.mobileCoverBuilding}" alt="" />
      <img class="mobile-ribbon-art" src="${base}${img.mobileRibbon}" alt="" />
      <img class="mobile-flowers-left-art" src="${base}${img.mobileFlowersLeft}" alt="" />
      <img class="mobile-flowers-right-art" src="${base}${img.mobileFlowersRight}" alt="" />
      ${petals}
      <div class="cover-vignette" aria-hidden="true"></div>
      <div class="cover-content">
        <img class="hutech-logo" src="${base}${img.logo}" alt="Đại học HUTECH" />
        <img class="mobile-cover-cap" src="${base}${img.mobileCap}" alt="" />
        <svg class="cap-hero" viewBox="0 0 220 122" aria-hidden="true">
          <ellipse class="cap-glow" cx="105" cy="61" rx="91" ry="24" />
          <ellipse class="cap-glow cap-glow-inner" cx="105" cy="61" rx="66" ry="16" />
          <path class="cap-board" d="m23 54 84-30 87 30-87 34-84-34Z" />
          <path class="cap-crown" d="M56 66v26c17 18 68 18 101 0V66l-50 20-51-20Z" />
          <path class="cap-tassel" d="m194 57-3 39" />
          <path class="cap-tassel-end" d="m187 96h9l5 13h-19l5-13Z" />
        </svg>
        
        <img id="cover-title-mobile" class="title-image" src="${base}${img.coverTitle || 'thiep_moi_text.png'}" alt="Thiệp Mời" />
        
        <p class="cover-event">${invitation.event.title}</p>
        <img class="mobile-cap-divider" src="${base}${img.mobileDivider}" alt="" />
        <p class="cover-message">${invitation.content.coverMessage}</p>
        <button class="open-button" type="button" data-open-invitation aria-label="Mở thiệp">
          <img class="mobile-open-button-art" src="${base}${img.mobileOpenButton}" alt="" />
        </button>
        <p class="cover-slogan">Dream Big<br /><span>Fly High</span></p>
      </div>
    </section>
  `;
}