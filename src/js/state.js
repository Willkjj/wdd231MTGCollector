export let decks = []
export let cardList = []


export function addDeck(deck) {
    decks.push(deck)

    saveDecksLocalStorage()
}
export function addCard(card) {
    const existing = cardList.find(item => item.id === card.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        card.quantity = 1
        cardList.push(card);
    }
    saveCardsLocalStorage()
}
export function saveDecksLocalStorage() {
    localStorage.setItem("deckList", JSON.stringify(decks))

    syncIndexStorage()
}

export function getDecksLocalStorage() {
    try {
        decks = JSON.parse(localStorage.getItem("deckList"))
    } catch (error) {
        console.error(error)
        decks = []
    }

    if (!decks) {
        decks = []
    }
}
export function setDecksList(newList) {
    decks = newList

}

export function saveCardsLocalStorage() {
    localStorage.setItem("cardList", JSON.stringify(cardList))
    syncIndexStorage()
}

export function getCardsLocalStorage() {
    try {
        cardList = JSON.parse(localStorage.getItem("cardList"))
    } catch (error) {
        console.error(error)
        cardList = []
    }

    if (!cardList) {
        cardList = []
    }
}
export function setCardsList(newList) {
    cardList = newList

}

function syncIndexStorage() {
    let saved = {}
    try {
        saved = JSON.parse(localStorage.getItem("mtgCollector.v1") || "{}")
    } catch {
        saved = {}
    }

    const collection = cardList.map(card => {
        const key = card.key || card.id || `${card.name}|${card.set}|${card.collector_number}`
        return {
            key,
            id: card.id,
            name: card.name,
            set: card.set,
            set_name: card.set_name,
            collector_number: card.collector_number,
            quantity: card.quantity || 0,
            colors: card.colors || [],
            rarity: card.rarity,
            type_line: card.type_line,
            image_uris: card.image_uris || null,
            card_faces: card.card_faces || null,
            mana_cost: card.mana_cost || "",
            cmc: card.cmc || 0
        }
    })

    localStorage.setItem("mtgCollector.v1", JSON.stringify({
        collection,
        decks: Array.isArray(decks) ? decks : (Array.isArray(saved.decks) ? saved.decks : [])
    }))
}

function init() {
    getCardsLocalStorage()
    getDecksLocalStorage()

    let saved = {}
    try {
        saved = JSON.parse(localStorage.getItem("mtgCollector.v1") || "{}")
    } catch {
        saved = {}
    }

    if (Array.isArray(saved.collection)) {
        saved.collection.forEach(card => {
            if (!cardList.find(item => (item.key || item.id) === (card.key || card.id))) {
                cardList.push({
                    id: card.id,
                    name: card.name,
                    set: card.set,
                    set_name: card.set_name,
                    collector_number: card.collector_number,
                    quantity: card.quantity || 0,
                    colors: card.colors || [],
                    rarity: card.rarity,
                    type_line: card.type_line,
                    image_uris: card.image_uris || null,
                    card_faces: card.card_faces || null,
                    mana_cost: card.mana_cost || "",
                    cmc: card.cmc || 0
                })
            }
        })
        saveCardsLocalStorage()
    }

    if (Array.isArray(saved.decks) && !decks.length) {
        setDecksList(saved.decks)
        saveDecksLocalStorage()
    }
}

init()