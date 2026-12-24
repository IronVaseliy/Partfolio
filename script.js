/* =====================================================
   01. НАСТРОЙКИ ПОРТФОЛИО

   Здесь можно менять основные надписи.
===================================================== */

const PORTFOLIO = {

    label: "WEB DESIGN PORTFOLIO",

    title: "My",

    titleItalic: "Projects",

    description:
        "A collection of websites and digital experiences I've created.",

    footer: "Personal Portfolio",

    openButton: "Open Website",

    comingButton: "Coming Soon",

    comingTitle: "Coming Soon",

    comingDescription:
        "This website is currently in development. Check back soon to explore the finished project."

};



/* =====================================================
   02. ПРОЕКТЫ

   status: "live" — готовый проект
   status: "soon" — будущий проект

   image: "" — автоматическая SVG-обложка
   image: "images/photo.webp" — своё изображение
===================================================== */

const PROJECTS = [

    /* ---------------- PROJECT 01 ---------------- */

    {

        id: "lito",

        title: "Літо цілий рік",

        description:
            "An online store for natural fruit treats, handmade snacks and thoughtful gifts.",

        type: "E-Commerce Website",

        url: "projects/lito/index.html",

        image: "",

        artwork: "fruit",

        status: "live"

    },


    /* ---------------- PROJECT 02 ---------------- */

    {

        id: "bakery",

        title: "Modern Bakery",

        description:
            "A modern bakery website with delicious products and a cozy design.",

        type: "Bakery Website",

        url: "projects/bakery/index.html",

        image: "",

        artwork: "architecture",

        status: "live"

    },


    /* ---------------- PROJECT 03 ---------------- */

    {

        id: "alpine-cafe",

        title: "Alpine Café",

        description:
            "A cozy coffee shop in the Swiss Alps.",

        type: "Coffee Shop Website",

        url: "projects/Coffe%20alp/public/alpine-cafe/index.html",

        image: "",

        artwork: "landscape",

        status: "live"

    }

];



/* =====================================================
   03. ОСНОВНЫЕ ЭЛЕМЕНТЫ
===================================================== */

const $ = selector => document.querySelector(selector);

const projectsGrid = $("#projectsGrid");

const viewer = $("#projectViewer");

const viewerTitle = $("#viewerTitle");

const frame = $("#projectFrame");

const loader = $("#viewerLoader");

const externalButton = $("#externalButton");

const backButton = $("#backButton");

const comingSoon = $("#comingSoon");

const comingBackButton = $("#comingBackButton");

const viewerHelp = $("#viewerHelp");

const fallbackLink = $("#fallbackLink");

let loadingTimer;

let previousFocus = null;



/* =====================================================
   04. СТРЕЛКА ДЛЯ КНОПОК
===================================================== */

const arrowIcon = `

    <svg
        viewBox="0 0 24 20"
        fill="none"
        aria-hidden="true"
    >

        <path
            d="M2 10H21M14 3L21 10L14 17"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
        />

    </svg>

`;



/* =====================================================
   05. ОБЛОЖКА ПЕРВОГО ПРОЕКТА
   Ботаническая иллюстрация — апельсин
===================================================== */

function fruitArtwork(id) {

    let rays = "";

    let segments = "";


    // Солнечные лучи

    for (let i = 0; i < 28; i++) {

        const angle = i * 360 / 28;

        rays += `

            <path
                d="M300 39V58"
                transform="rotate(${angle} 300 180)"
                stroke="#E2C48D"
                stroke-width="1.2"
                opacity=".45"
            />

        `;

    }


    // Сегменты апельсина

    for (let i = 0; i < 10; i++) {

        segments += `

            <path
                d="M300 188L320 121Q300 114 280 121Z"
                transform="rotate(${i * 36} 300 188)"
                fill="#CC984E"
                stroke="#F2D7A3"
                stroke-width="2"
            />

        `;

    }


    return `

        <svg
            viewBox="0 0 600 360"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >

            <defs>

                <linearGradient
                    id="fruitBackground${id}"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                >

                    <stop
                        offset="0%"
                        stop-color="#586D4C"
                    />

                    <stop
                        offset="100%"
                        stop-color="#233B2A"
                    />

                </linearGradient>

            </defs>


            <rect
                width="600"
                height="360"
                fill="url(#fruitBackground${id})"
            />


            <circle
                cx="300"
                cy="180"
                r="147"
                fill="none"
                stroke="#D6B77D"
                stroke-opacity=".32"
            />


            <circle
                cx="300"
                cy="180"
                r="136"
                fill="none"
                stroke="#D6B77D"
                stroke-opacity=".16"
            />


            ${rays}


            <!-- Botanical branches -->

            <g
                fill="none"
                stroke="#CCD6AD"
                stroke-width="1.6"
                opacity=".8"
            >

                <path
                    d="M126 302Q148 173 241 119"
                />

                <path
                    d="M162 218Q94 216 108 145Q166 164 162 218Z"
                />

                <path
                    d="M182 184Q151 120 215 91Q235 144 182 184Z"
                />

                <path
                    d="M137 268Q79 268 65 215Q118 211 137 268Z"
                />

                <path
                    d="M162 218L119 166"
                />

                <path
                    d="M182 184L207 109"
                />

                <path
                    d="M137 268L81 229"
                />

                <path
                    d="M445 298Q463 190 375 112"
                />

                <path
                    d="M442 223Q459 158 523 166Q509 220 442 223Z"
                />

                <path
                    d="M423 185Q402 125 454 92Q478 146 423 185Z"
                />

                <path
                    d="M445 260Q494 221 538 251Q500 298 445 260Z"
                />

                <path
                    d="M442 223L505 180"
                />

                <path
                    d="M423 185L451 111"
                />

                <path
                    d="M445 260L521 252"
                />

            </g>


            <!-- Orange -->

            <circle
                cx="300"
                cy="188"
                r="91"
                fill="#BD8D4D"
                stroke="#E7CA93"
                stroke-width="2"
            />


            <circle
                cx="300"
                cy="188"
                r="80"
                fill="#F0D6A3"
            />


            ${segments}


            <circle
                cx="300"
                cy="188"
                r="8"
                fill="#F0D6A3"
            />


            <!-- Leaf -->

            <path
                d="M299 99Q317 54 373 68Q349 108 299 99Z"
                fill="#789058"
                stroke="#C1CD96"
                stroke-width="1.5"
            />

            <path
                d="M299 99L357 75"
                stroke="#CAD4A3"
                stroke-width="1.4"
            />

            <path
                d="M300 99Q295 82 285 76"
                fill="none"
                stroke="#D9C491"
                stroke-width="3"
            />

        </svg>

    `;

}



/* =====================================================
   06. ОБЛОЖКА ВТОРОГО ПРОЕКТА
   Архитектура и золотистые арки
===================================================== */

function architectureArtwork(id) {

    let arches = "";


    for (let i = 0; i < 9; i++) {

        const left = 139 + i * 13;

        const radius = 300 - left;

        const right = 600 - left;


        arches += `

            <path

                d="
                    M${left} 324
                    V184
                    A${radius} ${radius} 0 0 1 ${right} 184
                    V324
                "

                stroke="#D6B987"

                stroke-width="1.25"

                opacity="${.27 + i * .065}"

                fill="none"

            />

        `;

    }


    return `

        <svg

            viewBox="0 0 600 360"

            xmlns="http://www.w3.org/2000/svg"

            preserveAspectRatio="xMidYMid slice"

            aria-hidden="true"

        >

            <defs>

                <linearGradient
                    id="architectureBackground${id}"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                >

                    <stop
                        offset="0%"
                        stop-color="#172B20"
                    />

                    <stop
                        offset="100%"
                        stop-color="#435B4B"
                    />

                </linearGradient>

            </defs>


            <rect
                width="600"
                height="360"
                fill="url(#architectureBackground${id})"
            />


            <!-- Decorative grid -->

            <g
                stroke="#D6B987"
                opacity=".15"
                fill="none"
            >

                <path d="M74 0V360"/>

                <path d="M526 0V360"/>

                <path d="M0 184H600"/>

                <circle cx="300" cy="184" r="221"/>

            </g>


            <!-- Arch background -->

            <path
                d="M243 324V184A57 57 0 0 1 357 184V324Z"
                fill="#1B3024"
            />


            ${arches}


            <!-- Sun -->

            <circle

                cx="300"

                cy="184"

                r="35"

                fill="#C5A879"

            />


            <circle

                cx="300"

                cy="184"

                r="46"

                fill="none"

                stroke="#C5A879"

                opacity=".5"

            />


            <!-- Mountains -->

            <path

                d="M243 267L268 234L299 255L329 227L357 264V324H243Z"

                fill="#3A5340"

            />


            <path

                d="M243 284L276 250L317 272L337 255L357 273V324H243Z"

                fill="#273E30"

            />


            <!-- Stairs -->

            <g

                stroke="#D6B987"

                opacity=".65"

                fill="none"

            >

                <path d="M111 324H489"/>

                <path d="M92 335H508"/>

                <path d="M72 347H528"/>

                <path d="M139 324L76 360"/>

                <path d="M461 324L524 360"/>

            </g>


        </svg>

    `;

}



/* =====================================================
   07. ОБЛОЖКА ТРЕТЬЕГО ПРОЕКТА
   Горы и золотистое солнце
===================================================== */

function landscapeArtwork(id) {

    let lines = "";


    for (let i = 0; i < 19; i++) {

        const y = 219 + i * 8;


        lines += `

            <path

                d="
                    M-20 ${y}

                    C115 ${y - 65}

                    185 ${y + 75}

                    300 ${y + 5}

                    S475 ${y - 80}

                    620 ${y - 15}
                "

                stroke="#D0B885"

                stroke-width="1"

                opacity="${.52 - i * .018}"

                fill="none"

            />

        `;

    }


    return `

        <svg

            viewBox="0 0 600 360"

            xmlns="http://www.w3.org/2000/svg"

            preserveAspectRatio="xMidYMid slice"

            aria-hidden="true"

        >

            <defs>

                <linearGradient

                    id="landscapeBackground${id}"

                    x1="0%"

                    y1="0%"

                    x2="0%"

                    y2="100%"

                >

                    <stop

                        offset="0%"

                        stop-color="#486052"

                    />

                    <stop

                        offset="100%"

                        stop-color="#172B20"

                    />

                </linearGradient>

            </defs>


            <rect

                width="600"

                height="360"

                fill="url(#landscapeBackground${id})"

            />


            <!-- Sun -->

            <circle

                cx="354"

                cy="121"

                r="65"

                fill="#C5A879"

            />


            <circle

                cx="354"

                cy="121"

                r="79"

                fill="none"

                stroke="#D2B987"

                opacity=".45"

            />


            <circle

                cx="354"

                cy="121"

                r="91"

                fill="none"

                stroke="#D2B987"

                opacity=".22"

            />


            <!-- Mountains -->

            <path

                d="
                    M0 171
                    Q80 85 165 151
                    T320 166
                    T460 135
                    Q540 93 600 144
                    V360H0Z
                "

                fill="#536B53"

            />


            <path

                d="
                    M0 194
                    Q100 128 191 200
                    T351 175
                    T600 164
                    V360H0Z
                "

                fill="#364F3D"

            />


            <path

                d="
                    M0 211
                    Q90 145 220 231
                    T400 198
                    T600 185
                    V360H0Z
                "

                fill="#253D2E"

            />


            ${lines}


            <!-- Birds -->

            <g

                stroke="#E2C795"

                stroke-width="1.3"

                fill="none"

            >

                <path
                    d="M145 90Q153 83 161 90Q169 83 177 90"
                />

                <path
                    d="M196 68Q201 63 206 68Q211 63 216 68"
                />

            </g>


        </svg>

    `;

}



/* =====================================================
   08. ВЫБОР ГРАФИЧЕСКОЙ ОБЛОЖКИ
===================================================== */

function getArtwork(type, id) {

    switch (type) {

        case "fruit":

            return fruitArtwork(id);


        case "architecture":

            return architectureArtwork(id);


        case "landscape":

            return landscapeArtwork(id);


        default:

            return architectureArtwork(id);

    }

}



/* =====================================================
   09. СОЗДАНИЕ КАРТОЧКИ ПРОЕКТА
===================================================== */

function createProjectCard(project, index) {


    const number = String(index + 1).padStart(2, "0");


    const isLive =

        project.status === "live" &&

        Boolean(project.url);


    // Внешняя обёртка

    const wrapper = document.createElement("div");

    wrapper.className = "card-wrapper";


    wrapper.style.setProperty(

        "--delay",

        `${Math.min(index, 3) * 130}ms`

    );


    // Карточка

    const article = document.createElement("article");

    article.className = "project-card";


    article.innerHTML = `

        <div class="project-cover">

            <span class="project-number">

                ${number}

            </span>

        </div>


        <div class="project-content">


            <p class="project-type"></p>


            <h2 class="project-title"></h2>


            <p class="project-description"></p>


            <div class="project-bottom">


                <a class="project-button
                    ${isLive ? "is-live" : "is-soon"}">

                    <span></span>

                    ${arrowIcon}

                </a>


            </div>


        </div>

    `;


    // Получаем элементы

    const cover = article.querySelector(".project-cover");

    const type = article.querySelector(".project-type");

    const title = article.querySelector(".project-title");

    const description = article.querySelector(
        ".project-description"
    );

    const button = article.querySelector(".project-button");


    // Заполняем текст

    type.textContent = project.type;

    title.textContent = project.title;

    description.textContent = project.description;


    button.querySelector("span").textContent =

        isLive

            ? PORTFOLIO.openButton

            : PORTFOLIO.comingButton;


    // Создаём индивидуальную ссылку

    button.href = `#project/${encodeURIComponent(project.id)}`;


    button.setAttribute(

        "aria-label",

        `${button.textContent.trim()}: ${project.title}`

    );


    // Обложка по умолчанию

    function showDefaultArtwork() {

        cover.classList.remove("has-image");

        cover.insertAdjacentHTML(

            "afterbegin",

            getArtwork(project.artwork, index)

        );

    }


    // Если добавлено изображение

    if (project.image) {

        const image = document.createElement("img");

        image.alt = `${project.title} — website preview`;

        image.loading = index < 3 ? "eager" : "lazy";

        image.decoding = "async";


        image.addEventListener("error", () => {

            image.remove();

            showDefaultArtwork();

        }, { once: true });


        image.src = project.image;

        cover.classList.add("has-image");

        cover.prepend(image);

    } else {

        showDefaultArtwork();

    }


    wrapper.appendChild(article);


    return wrapper;

}



/* =====================================================
   10. ВЫВОД ВСЕХ ПРОЕКТОВ
===================================================== */

function renderProjects() {

    const fragment = document.createDocumentFragment();


    PROJECTS.forEach((project, index) => {

        const card = createProjectCard(project, index);

        fragment.appendChild(card);

    });


    projectsGrid.replaceChildren(fragment);

}



/* =====================================================
   11. АНИМАЦИЯ ПРИ ПРОКРУТКЕ
===================================================== */

function setupAnimations() {

    const cards = document.querySelectorAll(".card-wrapper");


    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    if (

        reducedMotion ||

        !("IntersectionObserver" in window)

    ) {

        return;

    }


    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {


                if (!entry.isIntersecting) {

                    return;

                }


                entry.target.classList.remove("waiting");

                entry.target.classList.add("visible");


                observer.unobserve(entry.target);

            });

        },

        {

            threshold: .08,

            rootMargin: "0px 0px -15px 0px"

        }

    );


    cards.forEach(card => {

        card.classList.add("waiting");

        observer.observe(card);

    });

}



/* =====================================================
   12. ТЕКСТЫ ГЛАВНОЙ СТРАНИЦЫ
===================================================== */

function setupPortfolio() {

    $("#portfolioLabel").textContent = PORTFOLIO.label;


    const heading = $("#portfolioTitle");


    const italicTitle = document.createElement("em");

    italicTitle.textContent = PORTFOLIO.titleItalic;


    heading.replaceChildren(

        document.createTextNode(PORTFOLIO.title + " "),

        italicTitle

    );


    $("#portfolioDescription").textContent =

        PORTFOLIO.description;


    $("#footerTitle").textContent = PORTFOLIO.footer;


    $("#year").textContent = new Date().getFullYear();


    document.title =

        `${PORTFOLIO.title} ${PORTFOLIO.titleItalic} — ${PORTFOLIO.footer}`;

}



/* =====================================================
   13. ОТКРЫТИЕ РЕЖИМА ПРОСМОТРА
===================================================== */

function showViewer() {

    if (!viewer.open) {

        previousFocus = document.activeElement;

        viewer.showModal();

        document.body.classList.add("viewer-open");

    }

}



/* =====================================================
   14. ОЧИСТКА ПРЕДЫДУЩЕГО ПРОЕКТА
===================================================== */

function resetViewer() {

    clearTimeout(loadingTimer);


    frame.onload = null;

    frame.onerror = null;

    frame.hidden = true;

    frame.removeAttribute("src");


    loader.hidden = true;

    externalButton.hidden = true;

    comingSoon.hidden = true;

    viewerHelp.hidden = true;


    externalButton.removeAttribute("href");

    fallbackLink.removeAttribute("href");

}



/* =====================================================
   15. СТРАНИЦА COMING SOON
===================================================== */

function showComingSoon(project) {

    resetViewer();

    showViewer();


    viewerTitle.textContent = project.title;


    $("#comingLabel").textContent = project.title;

    $("#comingTitle").textContent = PORTFOLIO.comingTitle;


    $("#comingDescription").textContent =

        PORTFOLIO.comingDescription;


    comingSoon.hidden = false;


    document.title =

        `${project.title} — Coming Soon`;

}



/* =====================================================
   16. СТРАНИЦА ОШИБКИ
===================================================== */

function showError(title, description) {

    resetViewer();

    showViewer();


    viewerTitle.textContent = "Portfolio";


    $("#comingLabel").textContent = "Portfolio";

    $("#comingTitle").textContent = title;

    $("#comingDescription").textContent = description;


    comingSoon.hidden = false;

    document.title = title;

}



/* =====================================================
   17. ЗАГРУЗКА САЙТА В IFRAME
===================================================== */

function openProject(project) {


    // Если проект ещё не готов

    if (project.status !== "live" || !project.url) {

        showComingSoon(project);

        return;

    }


    let websiteUrl;


    // Проверяем адрес

    try {

        websiteUrl = new URL(

            project.url,

            document.baseURI

        );


        const protocols = ["http:", "https:"];


        if (window.location.protocol === "file:") {

            protocols.push("file:");

        }


        if (!protocols.includes(websiteUrl.protocol)) {

            throw new Error("Unsupported URL");

        }

    } catch {

        showError(

            "Website Unavailable",

            "The website address is not configured correctly."

        );

        return;

    }


    // Открываем просмотр

    resetViewer();

    showViewer();


    viewerTitle.textContent = project.title;


    document.title =

        `${project.title} — ${PORTFOLIO.footer}`;


    // Кнопка новой вкладки

    externalButton.href = websiteUrl.href;

    externalButton.hidden = false;


    // Резервная ссылка

    fallbackLink.href = websiteUrl.href;

    viewerHelp.hidden = false;


    // Показываем загрузку

    loader.hidden = false;

    frame.hidden = false;


    frame.title = `${project.title} — website preview`;


    // Убираем загрузку после открытия сайта

    frame.onload = () => {

        clearTimeout(loadingTimer);

        loader.hidden = true;

    };


    // Если сайт не загрузился

    frame.onerror = () => {

        clearTimeout(loadingTimer);

        loader.hidden = true;

    };


    // Защита от бесконечной загрузки

    loadingTimer = window.setTimeout(() => {

        loader.hidden = true;

    }, 8000);


    // Загружаем проект

    frame.src = websiteUrl.href;

}



/* =====================================================
   18. ЗАКРЫТИЕ ПРОЕКТА
===================================================== */

function hideViewer() {

    if (!viewer.open) {

        return;

    }


    resetViewer();

    viewer.close();


    document.body.classList.remove("viewer-open");


    document.title =

        `${PORTFOLIO.title} ${PORTFOLIO.titleItalic} — ${PORTFOLIO.footer}`;


    if (

        previousFocus &&

        previousFocus.isConnected &&

        typeof previousFocus.focus === "function"

    ) {

        previousFocus.focus({

            preventScroll: true

        });

    }

}



/* =====================================================
   19. ВОЗВРАЩЕНИЕ В ПОРТФОЛИО
===================================================== */

function backToPortfolio() {

    // Убираем адрес проекта, сохраняя позицию страницы

    history.replaceState(

        null,

        "",

        window.location.pathname + window.location.search

    );


    hideViewer();

}



/* =====================================================
   20. НАВИГАЦИЯ ПО ПРОЕКТАМ
===================================================== */

function handleRoute() {

    const hash = window.location.hash;


    if (!hash.startsWith("#project/")) {

        hideViewer();

        return;

    }


    let projectId;


    try {

        projectId = decodeURIComponent(

            hash.slice("#project/".length)

        );

    } catch {

        showError(

            "Project Not Found",

            "The requested project does not exist."

        );

        return;

    }


    const project = PROJECTS.find(

        item => item.id === projectId

    );


    if (!project) {

        showError(

            "Project Not Found",

            "This project does not exist or is no longer available."

        );

        return;

    }


    openProject(project);

}



/* =====================================================
   21. ОБРАБОТЧИКИ КНОПОК
===================================================== */

backButton.addEventListener(

    "click",

    backToPortfolio

);


comingBackButton.addEventListener(

    "click",

    backToPortfolio

);


// Закрытие клавишей Escape

viewer.addEventListener("cancel", event => {

    event.preventDefault();

    backToPortfolio();

});


// Обработка переходов браузера

window.addEventListener(

    "hashchange",

    handleRoute

);



/* =====================================================
   22. ЗАПУСК САЙТА
===================================================== */

setupPortfolio();

renderProjects();

setupAnimations();

handleRoute();
