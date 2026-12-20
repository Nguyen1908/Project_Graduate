
import './CoverMobile.css';

const backgroundImage =
    `${import.meta.env.BASE_URL}images/background_landscape.png`;

const logoBackgroundImage =
    `${import.meta.env.BASE_URL}images/background_logo.png`;

export function renderMobileCover() {
    return `
        <section
            class="cover-mobile"
            style="
                --cover-mobile-bg: url('${backgroundImage}');
                --cover-mobile-logo-bg: url('${logoBackgroundImage}');
            "
        >

            <!-- Background -->
            <div class="cover-mobile__background"></div>

            <!-- Grid -->
            <svg
                class="cover-mobile__grid"
                viewBox="0 0 390 844"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <g
                    fill="none"
                    stroke="#382c26"
                    stroke-width="1.2"
                    vector-effect="non-scaling-stroke"
                >
                    <!-- Vertical lines -->
                    <path d="
                        M45 0 V844

                        M345 0 V844

                        M192 780 V844
                    "/>

                    <!-- Horizontal lines -->
                    <path d="
                        M0 72 H390

                        M0 230 H390

                        M0 400 H390

                        M0 590 H45
                        M345 590 H390

                        M0 780 H390
                    "/>
                </g>
            </svg>

            <!-- Header -->
            <header class="cover-mobile__header">
                <div class="cover-mobile__header-title">
                    THIỆP MỜI TỐT NGHIỆP
                </div>
            </header>

            <!-- Corner decorations -->
            <div class="cover-mobile__corner cover-mobile__corner--tl"></div>
            <div class="cover-mobile__corner cover-mobile__corner--tr"></div>
            <div class="cover-mobile__corner cover-mobile__corner--bl"></div>
            <div class="cover-mobile__corner cover-mobile__corner--br"></div>

            <!-- Main -->
            <main class="cover-mobile__main">

                <!-- Logo -->
                <div class="cover-mobile__logo-area">

                    <div class="cover-mobile__year-circle">

                        <div class="cover-mobile__year-inner">
                            <div class="cover-mobile__year">
                                2027
                            </div>
                        </div>

                    </div>

                </div>

                <!-- Heading and button -->
                <div class="cover-mobile__content">

                    <h1 class="cover-mobile__heading">
                        <span>LỄ TỐT</span>
                        <span>NGHIỆP</span>
                    </h1>

                    <button
                        type="button"
                        class="cover-mobile__open-button"
                        data-page="invitation"
                    >
                        MỞ THIỆP
                    </button>

                </div>

            </main>

        </section>
    `;
}
