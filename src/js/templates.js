import { decks } from "./state.js"

export function autocompleteResults(result) {
    return `
    <p>${result}</p>
    `
}

export function cardTemplate(card) {
    const img = card.image_uris?.grid ? card.image_uris.grid : card.card_faces[0].image_uris.grid
    return `            
    <article class="card" id="${card.id}">
        <div class="image-wrap">
            <img src="${img}" alt="${card.name}">
        </div>
        <p>${card.name}</p>
        <p class="set-marker">${card.set}<span class="card-id">${card.collector_number}</span></p>
        <div class="card-actions">
            <button data-action="remove">-</button>
            <button data-action="deck-add" class="owned">${card.quantity} Owned</button>
            <button data-action="add">+</button>
            <button data-action="delete">x</button>
        </div>
        <div class="deck-select-box">
            <select class="deck-select" data-action="deck-select" hidden>
                <option value="">Add to deck...</option>
                ${decks.map(deck => `<option value="${deck.id}">${deck.name}</option>`).join("")}
            </select>
        </div>
    </article>`

}

export function deckTemplate(deck) {
    return `
    <article class="deck" id="${deck.id}">
        <a href="deckBuilder.html?id=${deck.id}">
            <div class="top-row">
                <p class="format-marker">${deck.format.toUpperCase()}</p>
                <button class="delete-deck" data-action="delete">X</button>
            </div>
            <h2 class="deck-name">${deck.name}</h2>
            <p class="description">${deck.description}</p>
            <div class="card-counts">
                <div class="deck-card-count">
                    <strong>${deck.cardCount}</strong>
                    <p>CARDS IN DECK</p>
                </div>
                <div class="library-card-count">
                    <strong>${deck.libraryCardCount}</strong>
                    <p>AVAILABLE IN LIBRARY</p>
                </div>
            </div>
        </a>
    </article>
    `
}

export function cardInDeckTemplate(card) {
    const img = card.image_uris?.grid ? card.image_uris.grid : card.card_faces[0].image_uris.grid
    return `            
    <article class="card" id="${card.id}">
        <div class="image-wrap">
            <img src="${img}" alt="${card.name}">
        </div>
        <p>${card.name}</p>
        <p class="set-marker">${card.set}<span class="card-id">${card.collector_number}</span></p>
        <div class="card-actions">
            <button data-action="remove">-</button>
            <button data-action="deck-add" class="owned">${card.quantity} In Deck</button>
            <button data-action="add">+</button>
            <button data-action="delete">x</button>
        </div>
    </article>`
}