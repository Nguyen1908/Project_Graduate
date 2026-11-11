const coverDesktopStyles = document.createElement('style');
coverDesktopStyles.textContent = `
.cover-vignette {
  background: linear-gradient(180deg, rgba(255, 255, 255, .13), transparent 38%, rgba(255, 255, 255, .06));
}
.cover-screen {
  z-index: 2;
  display: flex;
  align-items: center;
  transition: transform 650ms cubic-bezier(.72, 0, .28, 1), opacity 650ms ease;
}
.cover-screen.is-opening { transform: translateY(-100%); opacity: 0; }
.cover-content {
  position: relative;
  z-index: 2;
  display: flex;
  width: min(48vw, 660px);
  min-height: 100svh;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  margin-left: clamp(44px, 6vw, 112px);
  padding: clamp(58px, 9vh, 82px) 0 42px;
  text-align: left;
  animation: rise-in 850ms ease both;
}
.cap-hero {
  position: absolute;
  top: clamp(82px, 11vh, 112px);
  left: clamp(280px, 39vw, 530px);
  width: clamp(185px, 21vw, 285px);
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 6px 9px rgba(15, 73, 142, .22));
}
.cap-glow {
  fill: none;
  stroke: rgba(255, 255, 255, .9);
  stroke-width: 2;
  filter: drop-shadow(0 0 7px rgba(255, 255, 255, .96));
  transform: rotate(-8deg);
  transform-origin: 105px 61px;
}
.cap-glow-inner { stroke: rgba(255, 223, 142, .92); stroke-width: 1.5; }
.cap-board,
.cap-crown { fill: #073f91; stroke: #1b70c3; stroke-linejoin: round; stroke-width: 2; }
.cap-crown { fill: #052d69; }
.cap-tassel { fill: none; stroke: #edb32d; stroke-linecap: round; stroke-width: 3; }
.cap-tassel-end { fill: #edb32d; }
.cover-content h1 {
  margin: 0;
  color: #064bab;
  font-family: var(--script);
  font-size: clamp(58px, 6.2vw, 88px);
  font-weight: 400;
  letter-spacing: -.075em;
  line-height: 1.1;
  white-space: nowrap;
  text-shadow: 0 2px 12px rgba(255, 255, 255, .48);
}
.cover-event {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 2px 0 0;
  color: #073f91;
  font-size: clamp(14px, 1.45vw, 20px);
  font-weight: 700;
  letter-spacing: .22em;
  line-height: 1.35;
}
.cover-event::before,
.cover-event::after {
  width: clamp(27px, 4vw, 55px);
  height: 1px;
  flex: 0 0 auto;
  background: #0c55ac;
  content: '';
}
.cap-ornament {
  display: none;
  width: min(340px, 100%);
  align-items: center;
  gap: 10px;
  margin: clamp(18px, 3vh, 30px) 0 14px;
  color: #c28a1c;
}
.cap-ornament span { height: 1px; flex: 1; background: linear-gradient(90deg, transparent, #daa629); }
.cap-ornament span:last-child { background: linear-gradient(90deg, #daa629, transparent); }
.cap-ornament svg {
  width: 34px;
  height: 26px;
  overflow: visible;
  fill: #b17a17;
  filter: drop-shadow(0 1px 2px rgba(242, 188, 69, .65));
}
.cap-ornament svg path:last-child {
  fill: none;
  stroke: #b17a17;
  stroke-linecap: round;
  stroke-width: 1.7;
}
.cover-message {
  width: min(350px, 100%);
  max-width: 350px;
  margin: 0 0 clamp(18px, 3vh, 30px) clamp(70px, 14vw, 190px);
  color: #103f83;
  font-family: var(--script);
  font-size: clamp(19px, 2.2vw, 27px);
  font-style: italic;
  line-height: 1.55;
  text-align: center;
}
.open-button {
  position: relative;
  display: inline-flex;
  min-width: 205px;
  min-height: 52px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 22px;
  border: 1px solid #ffe177;
  border-radius: 999px;
  background: linear-gradient(120deg, #0b418f, #1468bf);
  box-shadow: 0 0 0 4px rgba(255, 255, 255, .6), 0 0 20px 5px rgba(255, 218, 91, .8), 0 7px 20px rgba(5, 58, 122, .22);
  color: #fff;
  cursor: pointer;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: .13em;
  text-transform: uppercase;
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.cover-content > .open-button { margin-left: calc(clamp(70px, 14vw, 190px) + 72px); }
.open-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 0 5px rgba(255, 255, 255, .68), 0 0 25px 7px rgba(255, 218, 91, .84), 0 10px 24px rgba(5, 58, 122, .3);
}
.open-icon-play,
.open-icon-envelope,
.open-icon-arrow { width: 20px; height: 20px; fill: currentColor; }
.open-icon-envelope,
.open-icon-arrow {
  display: none;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}
.cover-slogan { display: none; }
@media (max-height: 720px) and (min-width: 601px) {
  .device-desktop .cover-content {
    min-height: 100svh;
    padding-block: 4vh;
    transform: scale(.88);
    transform-origin: left center;
  }
  .device-desktop .cover-content .hutech-logo { width: 155px; margin-bottom: 20px; }
}
`;
document.head.append(coverDesktopStyles);

export function renderCoverDesktop(invitation) {
  return `
    <section class="cover-screen device-desktop" aria-labelledby="cover-title-desktop">
      <img class="scene-art" src="${import.meta.env.BASE_URL}${invitation.images.scene}" alt="" />
      <div class="cover-vignette" aria-hidden="true"></div>
      <div class="cover-content">
        <img class="hutech-logo" src="${import.meta.env.BASE_URL}${invitation.images.logo}" alt="Đại học HUTECH" />
        <svg class="cap-hero" viewBox="0 0 220 122" aria-hidden="true">
          <ellipse class="cap-glow" cx="105" cy="61" rx="91" ry="24" />
          <ellipse class="cap-glow cap-glow-inner" cx="105" cy="61" rx="66" ry="16" />
          <path class="cap-board" d="m23 54 84-30 87 30-87 34-84-34Z" />
          <path class="cap-crown" d="M56 66v26c17 18 68 18 101 0V66l-50 20-51-20Z" />
          <path class="cap-tassel" d="m194 57-3 39" />
          <path class="cap-tassel-end" d="m187 96h9l5 13h-19l5-13Z" />
        </svg>
        <h1 id="cover-title-desktop">${invitation.content.coverTitle}</h1>
        <p class="cover-event">${invitation.event.title}</p>
        <p class="cover-message">${invitation.content.coverMessage}</p>
        <button class="open-button" type="button" data-open-invitation>
          <svg class="open-icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 4 13 8-13 8V4Z" /></svg>
          <span>Mở thiệp</span>
        </button>
      </div>
    </section>
  `;
}
