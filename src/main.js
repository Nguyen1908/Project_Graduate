// import { renderDesktopCover } from './components/desktop/CoverWeb.js';
// import { renderDesktopInvitation } from './components/desktop/InvitationWeb.js';

// import { renderMobileCover } from './components/mobile/CoverMobile.js';
// import { renderMobileInvitation } from './components/mobile/InvitationMobile.js';

// import { recipients } from './config/recipients.js';

// const app = document.getElementById('app');

// const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwB3GaTZD89PfuAt4wdF6WM3ld4XRaeqAIim0jUnI93O1lwWxttpjSc9hqxOzCUDgo8AA/exec';

// let currentPage = 'cover';

// // ========================================
// // AUDIO STATE
// // ========================================

// let backgroundAudio = null;
// let voiceAudio = null;

// const audioEnabled = {
//     background: true,
//     voice: true
// };

// const audioVolume = {
//     background: 0.8,
//     voice: 1
// };

// // ========================================
// // DEVICE DETECTION
// // ========================================

// function isMobile() {
//     return window.matchMedia('(max-width: 768px)').matches;
// }

// // ========================================
// // RENDER
// // ========================================

// function render() {
//     const mobile = isMobile();

//     if (currentPage === 'cover') {
//         app.innerHTML = mobile
//             ? renderMobileCover()
//             : renderDesktopCover();
//     } else {
//         app.innerHTML = mobile
//             ? renderMobileInvitation()
//             : renderDesktopInvitation();
//     }
// }

// render();







import { renderMobileCover } from './components/mobile/CoverMobile.js';
import { renderMobileInvitation } from './components/mobile/InvitationMobile.js';

import { recipients } from './config/recipients.js';

const app = document.getElementById('app');

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwB3GaTZD89PfuAt4wdF6WM3ld4XRaeqAIim0jUnI93O1lwWxttpjSc9hqxOzCUDgo8AA/exec';

let currentPage = 'cover';

// ========================================
// AUDIO STATE
// ========================================

let backgroundAudio = null;
let voiceAudio = null;

const audioEnabled = {
    background: true,
    voice: true
};

const audioVolume = {
    background: 0.8,
    voice: 1
};

// ========================================
// RENDER MOBILE
// ========================================

function render() {
    if (currentPage === 'cover') {
        app.innerHTML = renderMobileCover();
    } else {
        app.innerHTML = renderMobileInvitation();
    }
}

render();









// ========================================
// STOP AUDIO
// ========================================

function stopAudio() {
    if (backgroundAudio) {
        backgroundAudio.pause();
        backgroundAudio.currentTime = 0;
        backgroundAudio = null;
    }

    if (voiceAudio) {
        voiceAudio.pause();
        voiceAudio.currentTime = 0;
        voiceAudio = null;
    }
}


// ========================================
// START AUDIO
// ========================================

function startAudio() {

    // Tránh phát nhạc nhiều lần
    stopAudio();

    const baseURL = import.meta.env.BASE_URL;

    // Kiểm tra URL để xác định thiệp chung hay riêng
    const params = new URLSearchParams(window.location.search);

    const recipientSlug = params.get('to');

    const recipient = recipientSlug
        ? recipients[recipientSlug]
        : null;

    // Thiệp chung: 80%
    // Thiệp riêng: 20%
    audioVolume.background = recipient ? 0.2 : 0.8;
    audioVolume.voice = 1;

    // ====================================
    // BACKGROUND MUSIC
    // ====================================

    backgroundAudio = new Audio(
        `${baseURL}audio/background.mp3`
    );

    backgroundAudio.loop = true;

    backgroundAudio.volume = audioVolume.background;
    backgroundAudio.muted = !audioEnabled.background;

    backgroundAudio.play().catch(error => {
        console.warn('Không thể phát nhạc nền:', error);
    });


    // ====================================
    // PERSONAL VOICE
    // ====================================

    if (recipient && recipient.voice) {

        const voicePath = recipient.voice.replace(/^\/+/, '');

        voiceAudio = new Audio(
            `${baseURL}${voicePath}`
        );

        voiceAudio.loop = false;

        voiceAudio.volume = audioVolume.voice;
        voiceAudio.muted = !audioEnabled.voice;

        voiceAudio.play().catch(error => {
            console.warn('Không thể phát giọng đọc:', error);
        });
    }

    // Cập nhật giao diện điều khiển
    updateAudioControls();
}


// ========================================
// UPDATE AUDIO CONTROLS
// ========================================

function updateAudioControls() {

    const audioTypes = ['background', 'voice'];

    audioTypes.forEach(type => {

        const audio = type === 'background'
            ? backgroundAudio
            : voiceAudio;

        if (!audio) return;

        // Cập nhật thanh âm lượng
        const slider = app.querySelector(
            `[data-audio-volume="${type}"]`
        );

        const percent = app.querySelector(
            `[data-audio-percent="${type}"]`
        );

        if (slider) {
            slider.value = audioVolume[type] * 100;
        }

        if (percent) {
            percent.textContent =
                `${Math.round(audioVolume[type] * 100)}%`;
        }

        // Cập nhật trạng thái bật/tắt
        const toggle = app.querySelector(
            `[data-audio-toggle="${type}"]`
        );

        if (toggle) {

            toggle.textContent = audioEnabled[type]
                ? 'Tắt'
                : 'Bật';

            toggle.setAttribute(
                'aria-pressed',
                String(audioEnabled[type])
            );
        }
    });
}

// ========================================
// NAVIGATION & MUSIC CONTROL
// ========================================

app.addEventListener('click', (event) => {

    // Xác nhận hoặc hủy mở thiệp riêng
    const warningButton = event.target.closest('[data-audio-warning]');

    if (warningButton) {
        const action = warningButton.dataset.audioWarning;
        const modal = app.querySelector('[data-audio-warning-modal]');

        if (modal) modal.remove();

        if (action === 'ok') {
            currentPage = 'invitation';
            render();
            startAudio();
        }

        return;
    }

    // Chuyển trang
    const pageButton = event.target.closest('[data-page]');

    if (pageButton) {
        const nextPage = pageButton.dataset.page;

        if (nextPage === currentPage) return;

        if (nextPage === 'invitation') {
            const recipient = getCurrentRecipient();

            if (recipient) {
                showAudioWarning();
                return;
            }
        }

        currentPage = nextPage;
        render();

        if (currentPage === 'invitation') {
            startAudio();
        } else {
            stopAudio();
        }

        return;
    }


    // Mở / đóng bảng điều khiển âm thanh
    const musicButton = event.target.closest('[data-music-panel]');
    const panel = app.querySelector('[data-music-content]');

    if (musicButton && panel) {

        panel.hidden = !panel.hidden;

        musicButton.setAttribute(
            'aria-expanded',
            String(!panel.hidden)
        );

        return;
    }


    // Bật / tắt từng loại âm thanh
    const toggleButton = event.target.closest('[data-audio-toggle]');

    if (toggleButton) {

        const type = toggleButton.dataset.audioToggle;

        audioEnabled[type] = !audioEnabled[type];

        const audio = type === 'background'
            ? backgroundAudio
            : voiceAudio;

        if (audio) {
            audio.muted = !audioEnabled[type];
        }

        updateAudioControls();

        return;
    }

    // Open RSVP modal
    if (event.target.closest('[data-rsvp-open]')) {
        const dialog = app.querySelector('[data-rsvp-dialog]');

        if (dialog) dialog.showModal();

        return;
    }

    // Close RSVP modal
    if (event.target.closest('[data-rsvp-close]')) {
        const dialog = app.querySelector('[data-rsvp-dialog]');

        if (dialog) dialog.close();

        return;
    }   
});


// ========================================
// CLICK OUTSIDE TO CLOSE MUSIC PANEL
// ========================================

document.addEventListener('click', (event) => {

    const panel = app.querySelector('[data-music-content]');

    if (!panel || panel.hidden) return;

    const musicButton = event.target.closest('[data-music-panel]');

    // Không đóng khi click nút nhạc hoặc bên trong panel
    if (
        musicButton ||
        panel.contains(event.target)
    ) {
        return;
    }

    panel.hidden = true;

    const button = app.querySelector('[data-music-panel]');

    if (button) {
        button.setAttribute('aria-expanded', 'false');
    }

});


app.addEventListener('submit', async (event) => {
    const form = event.target.closest('.invitation-web__rsvp-form');

    if (!form) return;

    // Ngăn trình duyệt gửi GET và thay đổi URL
    event.preventDefault();

    const submitButton = form.querySelector(
        '.invitation-web__rsvp-submit'
    );

    // Lấy dữ liệu từ form
    const formData = new FormData(form);

    const senderName = formData.get('sender_name')?.trim();
    const attendance = formData.get('attendance');
    const message = formData.get('message')?.trim() || '';

    // Lấy mã người nhận từ URL
    const params = new URLSearchParams(window.location.search);
    const recipient = params.get('to') || '';

    // Kiểm tra dữ liệu
    if (!senderName || !attendance) {
        alert('Vui lòng nhập tên và chọn trạng thái tham dự.');
        return;
    }

    // Chuẩn bị dữ liệu gửi lên Google Apps Script
    const data = {
        sender_name: senderName,
        recipient: recipient,
        attendance: attendance,
        message: message
    };

    submitButton.disabled = true;
    submitButton.textContent = 'ĐANG GỬI...';

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(data)
        });
        form.reset();

        const dialog = app.querySelector('[data-rsvp-dialog]');
        if (dialog) dialog.close();

    } catch (error) {
        console.error('Lỗi gửi phản hồi:', error);

        alert('Không thể gửi phản hồi. Vui lòng thử lại nhé!');

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'GỬI PHẢN HỒI';
    }
});


// ========================================
// VOLUME CONTROL
// ========================================

app.addEventListener('input', (event) => {

    const slider = event.target.closest('[data-audio-volume]');

    if (!slider) return;

    const type = slider.dataset.audioVolume;

    const volume = Number(slider.value) / 100;

    audioVolume[type] = volume;

    const audio = type === 'background'
        ? backgroundAudio
        : voiceAudio;

    if (audio) {
        audio.volume = volume;
    }

    // Cập nhật phần trăm
    const percent = app.querySelector(
        `[data-audio-percent="${type}"]`
    );

    if (percent) {
        percent.textContent = `${slider.value}%`;
    }

});

function getCurrentRecipient() {
    const params = new URLSearchParams(window.location.search);
    const recipientSlug = params.get('to');

    return recipientSlug ? recipients[recipientSlug] : null;
}

function showAudioWarning() {
    if (app.querySelector('[data-audio-warning-modal]')) return;

    app.insertAdjacentHTML('beforeend', `
        <div class="audio-warning" data-audio-warning-modal>
            <div class="audio-warning__box">
                <div class="audio-warning__icon">♫</div>

                <h2>MỘT LỜI NHẮN NHỎ</h2>

                <p>
                    Thiệp mời này có nhạc nền và lời nhắn bằng giọng nói
                    dành riêng cho bạn.
                </p>

                <p>
                    Khuyến nghị bạn nghe ở không gian riêng tư
                    hoặc sử dụng tai nghe nhé!
                </p>

                <div class="audio-warning__actions">
                    <button type="button" data-audio-warning="cancel">
                        Hủy
                    </button>

                    <button type="button" data-audio-warning="ok">
                        OK, mở thiệp
                    </button>
                </div>
            </div>
        </div>
    `);
}

// ========================================
// INITIALIZE
// ========================================

render();


