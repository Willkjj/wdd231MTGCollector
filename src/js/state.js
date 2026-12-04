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
export function setDecksList(newList){
    decks = newList

}

export function saveCardsLocalStorage() {
    localStorage.setItem("cardList", JSON.stringify(cardList))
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
export function setCardsList(newList){
    cardList = newList
}

function init() {
    getCardsLocalStorage()
    getDecksLocalStorage()
}

init()