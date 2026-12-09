import { cardList, decks } from "./state.js"

export function createHeader() {
    const sidebar = document.querySelector(".sidebar")

    sidebar.innerHTML = `
        <a class="brand" href="../index.html" aria-label="MTG Collector home">
            <span class="brand-mark">✦</span>
            <span><strong>MTG</strong><small>COLLECTOR</small></span>
        </a>
        <details class="workspace-menu" open>
            <summary class="mobile-nav-toggle">
                <span>Workspace menu</span>
                <span class="mobile-nav-chevron" aria-hidden="true">⌄</span>
            </summary>
            <p class="sidebar-label">WORKSPACE</p>
            <nav class="main-nav" aria-label="Workspace navigation">
                <a class="nav-item" href="../index.html"><span aria-hidden="true">⌕</span> Discover cards</a>
                <a class="nav-item" href="library.html"><span aria-hidden="true">▤</span> My library <b id="nav-library-count">${cardList.length}</b></a>
                <a class="nav-item" href="decks.html"><span aria-hidden="true">▦</span> Deck List <b id="nav-deck-count">${decks.length}</b></a>
            </nav>
        </details>
        <div class="sidebar-bottom">
            <div class="mana-orbit" aria-hidden="true"><span>●</span><span>◆</span><span>▲</span><span>✦</span><span>☼</span></div>
            <p class="sidebar-note">Every card has a story.<br>Keep yours together.</p>
            <span class="api-note"><i></i> Powered by Scryfall</span>
        </div>
    
    `

    const menu = sidebar.querySelector(".workspace-menu")
    const mobileViewport = window.matchMedia("(max-width: 650px)")
    menu.open = !mobileViewport.matches

    const currentPage = window.location.pathname.split("/").pop()
    const currentLink = [...sidebar.querySelectorAll(".nav-item")]
        .find(link => link.getAttribute("href") === currentPage)

    if (currentLink) {
        currentLink.classList.add("active")
        currentLink.setAttribute("aria-current", "page")
    }
}