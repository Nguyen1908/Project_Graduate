
import './InvitationMobile.css';
import { recipients } from '../../config/recipients.js';

const backgroundImage =
    `${import.meta.env.BASE_URL}images/background_landscape.png`;

const logoImage =
    `${import.meta.env.BASE_URL}images/background_logo.png`;

export function renderMobileInvitation() {
    const params = new URLSearchParams(window.location.search);
    const recipientSlug = params.get('to');
    const recipient = recipientSlug ? recipients[recipientSlug] : null;

    return `
        <section
            class="invitation-mobile"
            style="
                --invitation-background: url('${backgroundImage}');
                --invitation-logo: url('${logoImage}');
            "
        >

            <!-- MUSIC CONTROL -->
            <div class="invitation-web__music">

                <button
                    type="button"
                    class="invitation-web__music-button"
                    data-music-panel
                    aria-label="Điều khiển âm thanh"
                    aria-expanded="false"
                >
                    <span>♫</span>
                </button>

                <div
                    class="invitation-web__music-panel"
                    data-music-content
                    hidden
                >
                    <h3>ĐIỀU KHIỂN ÂM THANH</h3>

                    <div class="music-control">
                        <div class="music-control__header">
                            <span>♫ Nhạc nền</span>
                            <button
                                type="button"
                                data-audio-toggle="background"
                                aria-pressed="true"
                            >
                                Tắt
                            </button>
                        </div>

                        <input
                            type="range"
                            min="0"
                            max="100"
                            value="${recipient ? 20 : 80}"
                            data-audio-volume="background"
                            aria-label="Âm lượng nhạc nền"
                        />

                        <div class="music-control__value">
                            <span>Âm lượng</span>
                            <strong data-audio-percent="background">
                                ${recipient ? 20 : 80}%
                            </strong>
                        </div>
                    </div>

                    ${
                        recipient && recipient.voice
                        ? `
                            <div class="music-control">
                                <div class="music-control__header">
                                    <span>♬ Giọng đọc</span>
                                    <button
                                        type="button"
                                        data-audio-toggle="voice"
                                        aria-pressed="true"
                                    >
                                        Tắt
                                    </button>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value="100"
                                    data-audio-volume="voice"
                                    aria-label="Âm lượng giọng đọc"
                                />

                                <div class="music-control__value">
                                    <span>Âm lượng</span>
                                    <strong data-audio-percent="voice">
                                        100%
                                    </strong>
                                </div>
                            </div>
                        `
                        : ''
                    }
                </div>
            </div>

            <!-- MAIN CONTAINER -->
            <main class="invitation-mobile__container">

                <!-- TOP ROW -->
                <header class="invitation-mobile__top">

                    <button
                        type="button"
                        class="invitation-mobile__logo"
                        data-page="cover"
                        aria-label="Quay lại trang bìa"
                    >
                        <div class="invitation-mobile__logo-image"></div>
                        <span>2027</span>
                    </button>

                    <button
                        type="button"
                        class="invitation-mobile__rsvp"
                        data-rsvp-open
                    >
                        <span>✉</span>
                        <span>XÁC NHẬN THAM DỰ</span>
                    </button>

                </header>

                <!-- TITLE -->
                <h1 class="invitation-mobile__title">
                    LỄ TỐT NGHIỆP
                </h1>

                <!-- INVITATION CONTENT -->
                <section class="invitation-mobile__content">

                    ${
                        recipient
                        ? `<p>${recipient.message}</p>`
                        : `
                            <p>
                                Vậy là một chặng đường đáng nhớ của những năm
                                tháng đại học cũng đã đi đến hồi kết.
                                Đây không chỉ là dịp để đánh dấu một cột mốc
                                quan trọng, mà còn là cơ hội để lưu giữ thêm
                                những khoảnh khắc đẹp cùng những người đã đồng
                                hành và hiện diện trong hành trình vừa qua.
                            </p>

                            <p>
                                Sự hiện diện của mọi người sẽ là niềm vui và
                                là một điều đầy ý nghĩa trong ngày đặc biệt này.
                            </p>

                            <p>
                                Rất mong mọi người có thể đến chung vui và
                                cùng lưu lại những kỷ niệm đáng nhớ nhé!
                            </p>
                        `
                    }

                </section>

                <!-- EVENT INFORMATION -->
                <footer class="invitation-mobile__information">

                    <div class="invitation-mobile__date-time">

                        <div class="invitation-mobile__info-item">
                            <span>NGÀY</span>
                            <strong>16/01/2027</strong>
                        </div>

                        <div class="invitation-mobile__info-item">
                            <span>GIỜ</span>
                            <strong>10:30</strong>
                        </div>

                    </div>

                    <div class="invitation-mobile__divider"></div>

                    <div class="invitation-mobile__location">
                        <span>ĐỊA ĐIỂM</span>
                        <strong>E3-05.01, Thu Duc Campus</strong>
                    </div>

                </footer>

            </main>

            <!-- RSVP MODAL -->
            <dialog
                class="invitation-web__rsvp-modal"
                data-rsvp-dialog
            >

                <button
                    type="button"
                    class="invitation-web__rsvp-close"
                    data-rsvp-close
                    aria-label="Đóng"
                >
                    &times;
                </button>

                <h2 class="invitation-web__rsvp-title">
                    XÁC NHẬN THAM DỰ
                </h2>

                <p class="invitation-web__rsvp-description">
                    Rất mong nhận được phản hồi từ bạn!
                </p>

                <form class="invitation-web__rsvp-form">

                    <div class="rsvp-field">
                        <label for="rsvp-name">Tên của bạn</label>
                        <input
                            type="text"
                            id="rsvp-name"
                            name="sender_name"
                            placeholder="Nhập họ và tên"
                            required
                        />
                    </div>

                    <fieldset class="rsvp-field">
                        <legend>Bạn có thể tham dự không?</legend>

                        <div class="rsvp-options">

                            <label class="rsvp-option">
                                <input
                                    type="radio"
                                    name="attendance"
                                    value="Có"
                                    required
                                />
                                <span class="rsvp-option__circle"></span>
                                <span>Có, mình sẽ tham dự</span>
                            </label>

                            <label class="rsvp-option">
                                <input
                                    type="radio"
                                    name="attendance"
                                    value="Không"
                                />
                                <span class="rsvp-option__circle"></span>
                                <span>Rất tiếc, mình không thể tham dự</span>
                            </label>

                        </div>
                    </fieldset>

                    <div class="rsvp-field">
                        <label for="rsvp-message">Lời chúc</label>
                        <textarea
                            id="rsvp-message"
                            name="message"
                            placeholder="Gửi lời chúc đến mình nhé!"
                            rows="4"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        class="invitation-web__rsvp-submit"
                    >
                        GỬI PHẢN HỒI
                    </button>

                </form>
            </dialog>

        </section>
    `;
}
