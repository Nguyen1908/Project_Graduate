import { createAudioPlayer } from './components/AudioPlayer.js';
import { renderCoverDesktop } from './components/desktop/CoverDesktop.js';
import { renderInvitationDesktop } from './components/desktop/InvitationDesktop.js';
import { renderCoverMobile } from './components/mobile/CoverMobile.js';
import { renderInvitationMobile } from './components/mobile/InvitationMobile.js';
import { invitation } from './config/invitation.js';
import { recipients } from './config/recipients.js';

const baseStyles = document.createElement('style');
baseStyles.textContent = `
:root {
  font-family: Arial, 'Segoe UI', sans-serif;
  color: #0a469a;
  background: #d7ecff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  --blue: #064ca8;
  --deep-blue: #073f91;
  --gold: #f3c54f;
  --script: 'Segoe Script', 'Brush Script MT', cursive;
}

* { box-sizing: border-box; }

html,
body,
#app {
  width: 100%;
  min-width: 320px;
  min-height: 100%;
  margin: 0;
}

body { min-height: 100svh; }
button,
input { font: inherit; }

button:focus-visible,
input:focus-visible {
  outline: 3px solid #e8b94f;
  outline-offset: 3px;
}

.invitation-shell { min-height: 100svh; }

.cover-screen,
.invitation-screen {
  position: fixed;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  background: #b7dafa;
}

.cover-screen.device-mobile,
.invitation-screen.device-mobile { display: none; }

.scene-art {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.cover-vignette,
.invitation-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.mobile-building-art,
.mobile-flowers-art { display: none; }

.hutech-logo {
  display: block;
  width: clamp(150px, 15vw, 200px);
  height: auto;
  margin: 0 0 clamp(36px, 6vh, 52px);
  mix-blend-mode: multiply;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

@keyframes rise-in {
  from { transform: translateY(14px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@media (max-width: 600px), (max-aspect-ratio: 4/5) {
  .device-desktop { display: none !important; }
  .cover-screen.device-mobile,
  .invitation-screen.device-mobile { display: flex; }
  .scene-art { object-position: 28% center; }
  .mobile-building-art,
  .mobile-flowers-art {
    position: absolute;
    z-index: 2;
    display: block;
    height: auto;
    pointer-events: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
`;
document.head.append(baseStyles);

const app = document.querySelector('#app');
const recipientKey = new URLSearchParams(window.location.search).get('to')?.toLowerCase();
const recipient = recipientKey
  ? Object.entries(recipients).find(([key]) => key.toLowerCase() === recipientKey)?.[1]
  : null;

app.innerHTML = `
  <main class="invitation-shell">
    ${renderCoverDesktop(invitation)}
    ${renderInvitationDesktop(invitation, recipient)}
    ${renderCoverMobile(invitation)}
    ${renderInvitationMobile(invitation, recipient)}
  </main>
`;

const audioPlayer = createAudioPlayer(invitation.audio, recipient?.voice);
document.querySelector('.invitation-shell').append(audioPlayer.element);

const shell = document.querySelector('.invitation-shell');
const covers = document.querySelectorAll('.cover-screen');
const invitationScreens = document.querySelectorAll('.invitation-screen');
const mobileViewport = window.matchMedia('(max-width: 600px), (max-aspect-ratio: 4/5)');
let activeDevice = mobileViewport.matches ? 'mobile' : 'desktop';
let invitationIsOpen = false;

function updateScreens() {
  shell.classList.toggle('has-opened', invitationIsOpen);
  covers.forEach((cover) => {
    const isActiveCover = cover.classList.contains(`device-${activeDevice}`);
    const isVisible = isActiveCover && !invitationIsOpen;
    cover.classList.toggle('is-opening', isActiveCover && invitationIsOpen);
    cover.setAttribute('aria-hidden', String(!isVisible));
  });
  invitationScreens.forEach((invitationScreen) => {
    const isActiveInvitation = invitationScreen.classList.contains(`device-${activeDevice}`);
    const isVisible = isActiveInvitation && invitationIsOpen;
    invitationScreen.classList.toggle('is-visible', isVisible);
    invitationScreen.setAttribute('aria-hidden', String(!isVisible));
    if (isVisible) invitationScreen.scrollTop = 0;
  });
}

mobileViewport.addEventListener('change', (event) => {
  activeDevice = event.matches ? 'mobile' : 'desktop';
  updateScreens();
});

document.querySelectorAll('[data-open-invitation]').forEach((openButton) => {
  openButton.addEventListener('click', () => {
    activeDevice = openButton.closest('.device-mobile') ? 'mobile' : 'desktop';
    invitationIsOpen = true;
    updateScreens();
    audioPlayer.play();
  });
});

document.querySelectorAll('[data-back-to-cover]').forEach((backButton) => {
  backButton.addEventListener('click', () => {
    activeDevice = backButton.closest('.device-mobile') ? 'mobile' : 'desktop';
    invitationIsOpen = false;
    updateScreens();
    audioPlayer.stop();
    document.querySelector(`.cover-screen.device-${activeDevice} [data-open-invitation]`).focus();
  });
});

updateScreens();
