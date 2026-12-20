
import './CoverWeb.css';

const backgroundImage =
    `${import.meta.env.BASE_URL}images/background_landscape.png`;

const logoBackgroundImage =
    `${import.meta.env.BASE_URL}images/background_logo.png`;

export function renderDesktopCover() {
    return `
        <section
            class="cover-web"
            style="
                --cover-bg: url('${backgroundImage}');
                --cover-logo-bg: url('${logoBackgroundImage}');
            "
        >

            <div class="cover-web__background"></div>

            <!-- Grid -->
            <svg
                class="cover-web__grid"
                viewBox="0 0 1472 1045"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <g
                    fill="none"
                    stroke="#382c26"
                    stroke-width="2.5"
                    vector-effect="non-scaling-stroke"
                >
                    <!-- Vertical lines -->
                    <path d="
                        M105 0 V1045

                        M421 105 V1045

                        M737 0 V1045

                        M1052 0 V105
                        M1052 947 V1045

                        M1368 0 V1045
                    "/>
                    <!-- Horizontal lines -->
                    <path d="
                        M0 105 H1472

                        M0 381 H737
                        M1368 381 H1472

                        M0 682 H737
                        M1368 682 H1472

                        M0 947 H1472
                    "/>
                </g>
            </svg>

            <!-- Header -->
            <header class="cover-web__header">
                <div class="cover-web__header-title">
                    THIỆP MỜI TỐT NGHIỆP
                </div>
            </header>

            <!-- Corner decorations -->
            <div class="cover-web__corner cover-web__corner--tl"></div>
            <div class="cover-web__corner cover-web__corner--tr"></div>
            <div class="cover-web__corner cover-web__corner--bl"></div>
            <div class="cover-web__corner cover-web__corner--br"></div>

            <!-- Main -->
            <main class="cover-web__main">

                <!-- Left: 2027 logo -->
                <div class="cover-web__left">

                    <div class="cover-web__year-circle">

                        <div class="cover-web__year-inner">
                            <div class="cover-web__year">
                                2027
                            </div>

                        </div>
                    </div>
                </div>

                <!-- Right: Heading -->
                <div class="cover-web__right">

                    <h1 class="cover-web__heading">
                        <span>LỄ TỐT</span>
                        <span>NGHIỆP</span>
                    </h1>

                    <button
                        class="cover-web__open-button"
                        data-page="invitation"
                    >
                        MỞ THIỆP
                    </button>

                </div>

            </main>
        </section>
    `;
}
