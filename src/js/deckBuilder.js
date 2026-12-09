import { decks, saveDecksLocalStorage } from "./state.js"
import { cardInDeckTemplate } from "./templates.js"

function getParam(param)  {
    const paramString = window.location.search
    const params = new URLSearchParams(paramString)
    return params.get(param)
}

function renderDeck(){
    const uuid = getParam("id")
    const deck = decks.find((deck) => deck.id == uuid )
    renderDeckName(deck)
    renderCards(deck)
    renderCardActions(deck)

}

function renderDeckName(deck) {
    const h2 = document.querySelector("#deck-title-header")

    h2.textContent = deck.name
}
function renderCards(deck){
    const cardBox = document.querySelector("#card-box")
    const cards = deck.cards

    const html = cards.map(cardInDeckTemplate).join("")

    cardBox.innerHTML = html

}

function renderCardActions(deck) {

    const cardBox = document.querySelector("#card-box")

    cardBox.addEventListener("click", (e) => {
        const button = e.target.closest("button")
        if (!button) { return }
        
        const article = button.closest("article.card")
        const cardID = article.id
        const card = deck.cards.find(item => item.id == cardID )

        if (!card) { return }

        switch (button.dataset.action){
            case "add" :
                card.quantity++
                deck.cardCount++
                break

            case "remove" :
                card.quantity--
                deck.cardCount--


                if (card.quantity <= 0) {
                    deck.cards = deck.cards.filter(
                        (item) => item.id !== cardID
                    );
                }
            
        
                break
            case "delete" :
                deck.cardCount -= card.quantity
                deck.cards = deck.cards.filter(
                    (item) => item.id !== cardID
                );                
                break
        }
        
        renderCards(deck)
        saveDecksLocalStorage()

    })
}

function init(){
    renderDeck()
}

init()