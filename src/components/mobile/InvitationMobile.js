const invitationMobileStyles = document.createElement('style');
invitationMobileStyles.textContent = `
@media (max-width: 600px), (max-aspect-ratio: 4/5) {
  .invitation-screen {
    align-items: flex-start;
    justify-content: flex-start;
    padding: max(8svh, env(safe-area-inset-top) + 22px) 20px 105px;
  }
  .invitation-screen .scene-art { object-position: center; }
  .invitation-overlay {
    background: linear-gradient(180deg, rgba(222, 239, 255, .04), rgba(226, 240, 255, .16) 58%, rgba(226, 240, 255, .34));
  }
  .invitation-card {
    position: relative;
    z-index: 4;
    width: 100%;
    min-height: 0;
    justify-content: flex-start;
    margin: 0;
    padding: 0 0 12px;
    text-align: center;
  }
  .invitation-screen .mobile-building-art { top: 22%; right: -50%; bottom: auto; width: 88vw; z-index: 2; }
  .invitation-screen .mobile-ribbon-art,
  .invitation-screen .mobile-flowers-left-art,
  .invitation-screen .mobile-flowers-right-art {
    position: absolute;
    z-index: 3;
    display: block;
    height: auto;
    pointer-events: none;
  }
  .invitation-screen .mobile-ribbon-art { bottom: -1%; left: -7%; width: 114%; }
  .invitation-screen .mobile-flowers-left-art { bottom: -4%; left: -10%; width: 43%; }
  .invitation-screen .mobile-flowers-right-art { right: -10%; bottom: -4%; width: 43%; }
  .invitation-screen .mobile-petal {
    position: absolute;
    z-index: 2;
    display: block;
    width: clamp(17px, 6vw, 25px);
    height: auto;
    pointer-events: none;
  }
  .invitation-screen .mobile-petal-one { top: 24%; right: 7%; transform: rotate(28deg); }
  .invitation-screen .mobile-petal-two { top: 53%; left: 9%; width: clamp(15px, 5vw, 20px); transform: rotate(-35deg); }
  .invitation-card .invitation-logo-button {
    width: clamp(138px, 39vw, 158px);
    margin: 0 auto clamp(76px, 9svh, 82px);
  }
  .invitation-card .invitation-logo-button .hutech-logo { width: 100%; margin: 0; }
  .invitation-card h1 {
    font-size: clamp(46px, 13vw, 56px);
    line-height: 1.05;
    text-align: left;
    transform: scaleX(.9);
    transform-origin: left center;
  }
  .invitation-card h2 { justify-content: center; gap: 8px; font-size: clamp(13px, 3.4vw, 15px); letter-spacing: .14em; }
  .invitation-card h2::before,
  .invitation-card h2::after { width: clamp(18px, 5vw, 25px); }
  .introduction {
    width: min(300px, 96%);
    max-width: none;
    margin: clamp(54px, 7svh, 62px) auto clamp(36px, 6.5svh, 54px);
    color: #123f80;
    font-size: clamp(11px, 3.1vw, 13px);
    font-style: italic;
    line-height: 1.4;
    text-align: center;
  }
  .event-details {
    width: min(100%, 340px);
    grid-template-columns: 1fr;
    gap: clamp(15px, 2.8svh, 21px);
    margin: 0 auto clamp(24px, 4.5svh, 36px);
    text-align: left;
  }
  .detail-item { align-items: flex-start; gap: 11px; }
  .detail-icon { display: block; width: 23px; height: 23px; flex: 0 0 23px; object-fit: contain; }
  .detail-label { font-size: 12px; }
  .detail-item strong,
  .detail-address { font-size: 12px; line-height: 1.4; }
  .common-message {
    width: min(100%, 320px);
    margin: 0 auto clamp(25px, 3.5svh, 30px);
    color: #123f80;
    font-size: 13px;
    line-height: 1.5;
    text-align: center;
  }
  .invitation-signature-art {
    display: block;
    width: clamp(160px, 48vw, 190px);
    height: auto;
    margin: 0 auto;
  }
}
@media (max-height: 700px) and (max-width: 600px) {
  .device-mobile.invitation-screen {
    padding-top: max(4svh, env(safe-area-inset-top) + 16px);
    padding-bottom: 85px;
  }
  .device-mobile.invitation-screen .mobile-building-art { top: 22%; right: -50%; width: 86vw; }
  .device-mobile .invitation-card .invitation-logo-button { margin-bottom: 22px; }
  .device-mobile .introduction { margin-top: 18px; margin-bottom: 20px; }
  .device-mobile .event-details { gap: 11px; margin-bottom: 14px; }
  .device-mobile .common-message { margin-bottom: 8px; }
  .device-mobile .invitation-signature-art { width: 150px; }
}
`;
document.head.append(invitationMobileStyles);

export function renderInvitationMobile(invitation, recipient) {
  const message = recipient?.message || invitation.content.mobileMessage || invitation.content.commonMessage;

  return `
    <section class="invitation-screen device-mobile" aria-labelledby="invitation-title-mobile" aria-hidden="true">
      <img class="scene-art" src="${import.meta.env.BASE_URL}${invitation.images.mobileScene}" alt="" />
      <img class="mobile-building-art" src="${import.meta.env.BASE_URL}${invitation.images.mobileInvitationBuilding}" alt="" />
      <img class="mobile-ribbon-art" src="${import.meta.env.BASE_URL}${invitation.images.mobileRibbon}" alt="" />
      <img class="mobile-flowers-left-art" src="${import.meta.env.BASE_URL}${invitation.images.mobileFlowersLeft}" alt="" />
      <img class="mobile-flowers-right-art" src="${import.meta.env.BASE_URL}${invitation.images.mobileFlowersRight}" alt="" />
      <img class="mobile-petal mobile-petal-one" src="${import.meta.env.BASE_URL}${invitation.images.mobilePetal}" alt="" />
      <img class="mobile-petal mobile-petal-two" src="${import.meta.env.BASE_URL}${invitation.images.mobilePetal}" alt="" />
      <div class="invitation-overlay" aria-hidden="true"></div>
      <article class="invitation-card">
        <button class="invitation-logo-button" type="button" data-back-to-cover aria-label="Logo HUTECH - quay lại trang bìa">
          <img class="hutech-logo" src="${import.meta.env.BASE_URL}${invitation.images.logo}" alt="" />
        </button>
        <h1 id="invitation-title-mobile">${invitation.content.coverTitle}</h1>
        <h2>${invitation.event.title}</h2>
        <p class="introduction">${invitation.content.introduction}</p>

        <div class="event-details">
          <div class="detail-item">
            <img class="detail-icon" src="${import.meta.env.BASE_URL}${invitation.images.mobileCalendarIcon}" alt="" />
            <div>
              <span class="detail-label">Thời gian</span>
              <strong>${invitation.event.time} | ${invitation.event.date}</strong>
            </div>
          </div>
          <div class="detail-item">
            <img class="detail-icon" src="${import.meta.env.BASE_URL}${invitation.images.mobileLocationIcon}" alt="" />
            <div>
              <span class="detail-label">Địa điểm</span>
              <strong>${invitation.event.location}</strong>
              <span class="detail-address">${invitation.event.address}</span>
            </div>
          </div>
        </div>

        <p class="common-message">${message}</p>
        <img class="invitation-signature-art" src="${import.meta.env.BASE_URL}${invitation.images.mobileSignature}" alt="${invitation.content.closing} ${invitation.sender.name}" />
      </article>
    </section>
  `;
}
