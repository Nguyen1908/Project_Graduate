const invitationDesktopStyles = document.createElement('style');
invitationDesktopStyles.textContent = `
.invitation-card h1 {
  margin: 0;
  color: #064bab;
  font-family: var(--script);
  font-size: clamp(56px, 6vw, 88px);
  font-weight: 400;
  letter-spacing: -.075em;
  line-height: 1.1;
  white-space: nowrap;
  text-shadow: 0 2px 12px rgba(255, 255, 255, .48);
}
.invitation-card h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #073f91;
  font-size: clamp(13px, 1.35vw, 18px);
  font-weight: 700;
  letter-spacing: .22em;
  line-height: 1.35;
}
.invitation-card h2::before,
.invitation-card h2::after {
  width: clamp(27px, 4vw, 55px);
  height: 1px;
  flex: 0 0 auto;
  background: #0c55ac;
  content: '';
}
.invitation-screen {
  z-index: 1;
  display: flex;
  align-items: stretch;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 5vh 0 6vh;
  opacity: 0;
  visibility: hidden;
  transition: opacity 550ms ease;
}
.invitation-screen.is-visible { opacity: 1; visibility: visible; }
.invitation-logo-button {
  display: block;
  width: clamp(145px, 15vw, 190px);
  margin: 0 0 clamp(22px, 4vh, 38px);
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
}
.invitation-overlay {
  background: linear-gradient(90deg, rgba(222, 239, 255, .5), rgba(226, 242, 255, .25) 55%, rgba(226, 242, 255, .04));
}
.invitation-card {
  position: relative;
  z-index: 2;
  display: flex;
  width: min(53vw, 680px);
  min-height: min(90svh, 760px);
  flex-direction: column;
  justify-content: center;
  margin-left: clamp(42px, 5.2vw, 92px);
  padding: 14px 0 68px;
  text-align: left;
  animation: rise-in 650ms 100ms ease both;
}
.invitation-card .invitation-logo-button {
  width: clamp(145px, 15vw, 190px);
  margin-bottom: clamp(22px, 4vh, 38px);
}
.invitation-logo-button .hutech-logo { width: 100%; margin: 0; }
.invitation-card h1 { font-size: clamp(54px, 6vw, 86px); }
.introduction {
  max-width: 465px;
  margin: clamp(14px, 2.5vh, 24px) 0 clamp(24px, 4vh, 38px);
  color: #153f7e;
  font-family: var(--script);
  font-size: clamp(17px, 1.8vw, 23px);
  font-style: italic;
  line-height: 1.5;
  text-align: center;
}
.event-details {
  display: grid;
  width: min(100%, 560px);
  grid-template-columns: minmax(150px, .75fr) minmax(230px, 1.25fr);
  gap: clamp(16px, 2.5vw, 34px);
  margin: 0 0 clamp(24px, 4vh, 38px);
  text-align: left;
}
.detail-item { display: flex; min-width: 0; align-items: flex-start; gap: 11px; color: #103e7f; }
.detail-icon {
  width: 27px;
  height: 27px;
  flex: 0 0 27px;
  fill: none;
  stroke: #074eaa;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}
.detail-label,
.detail-item strong,
.detail-address { display: block; }
.detail-label { margin: 0 0 3px; font-size: 14px; font-weight: 500; }
.detail-item strong { font-size: 13px; line-height: 1.5; }
.detail-address { font-size: 12px; line-height: 1.45; }
.common-message {
  max-width: 520px;
  margin: 0 0 clamp(22px, 4vh, 38px);
  color: #103f82;
  font-size: 14px;
  line-height: 1.7;
  text-align: center;
}
.signature {
  display: flex;
  width: min(100%, 520px);
  flex-direction: column;
  align-items: center;
  gap: 2px;
  color: #10458e;
  font-family: var(--script);
  font-size: clamp(20px, 2vw, 27px);
  font-style: italic;
  line-height: 1.2;
  text-align: center;
}
.signature strong {
  position: relative;
  min-width: 180px;
  margin-top: 2px;
  font-size: clamp(26px, 2.6vw, 36px);
  font-weight: 400;
}
.signature strong::after {
  position: absolute;
  right: 2px;
  bottom: -3px;
  left: 18px;
  height: 1px;
  background: #10458e;
  content: '';
  transform: rotate(-5deg);
}
@media (max-height: 720px) and (min-width: 601px) {
  .device-desktop .invitation-card {
    min-height: 100svh;
    transform: scale(.86);
    transform-origin: left center;
  }
  .device-desktop .invitation-card .invitation-logo-button { margin-bottom: 18px; }
}
`;
document.head.append(invitationDesktopStyles);

export function renderInvitationDesktop(invitation, recipient) {
  const message = recipient?.message || invitation.content.commonMessage;

  return `
    <section class="invitation-screen device-desktop" aria-labelledby="invitation-title-desktop" aria-hidden="true">
      <img class="scene-art" src="${import.meta.env.BASE_URL}${invitation.images.scene}" alt="" />
      <div class="invitation-overlay" aria-hidden="true"></div>
      <article class="invitation-card">
        <button class="invitation-logo-button" type="button" data-back-to-cover aria-label="Logo HUTECH - quay lại trang bìa">
          <img class="hutech-logo" src="${import.meta.env.BASE_URL}${invitation.images.logo}" alt="" />
        </button>
        <h1 id="invitation-title-desktop">${invitation.content.coverTitle}</h1>
        <h2>${invitation.event.title}</h2>
        <p class="introduction">${invitation.content.introduction}</p>

        <div class="event-details">
          <div class="detail-item">
            <svg class="detail-icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="16" rx="2" />
              <path d="M7.5 2.8v4.4M16.5 2.8v4.4M4 9.5h16M8 13h2m4 0h2m-8 4h2m4 0h2" />
            </svg>
            <div>
              <span class="detail-label">Thời gian</span>
              <strong>${invitation.event.time} | ${invitation.event.date}</strong>
            </div>
          </div>
          <div class="detail-item">
            <svg class="detail-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.3" />
            </svg>
            <div>
              <span class="detail-label">Địa điểm</span>
              <strong>${invitation.event.location}</strong>
              <span class="detail-address">${invitation.event.address}</span>
            </div>
          </div>
        </div>

        <p class="common-message">${message}</p>
        <div class="signature">
          <span>${invitation.content.closing}</span>
          <strong>${invitation.sender.name}</strong>
        </div>
      </article>
    </section>
  `;
}
