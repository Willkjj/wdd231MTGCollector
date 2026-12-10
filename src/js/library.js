import { searchCardFuzzy, searchAutoComplete } from "./api.js";
import { autocompleteResults, cardTemplate } from "./templates.js";

import { cardList, decks, saveCardsLocalStorage, getCardsLocalStorage, addCard, setCardsList, getDecksLocalStorage, saveDecksLocalStorage } from "./state.js";
import { createHeader } from "./header.js";

//TODO: when card quantity is 0 or less, remove it from the library. 
//TODO: the delete button should set the quantity to 0
//TODO: Any of the card actions should rerender the page

function renderCard() {
    const library = document.querySelector(".card-box")

    let html = cardList.map(cardTemplate).join("")

    library.innerHTML = html
    createHeader()
}

export function addCardToLibrary(card) {
    addCard(card)

    renderCard()
    renderCardsAvailableCount()
}

async function renderAddCard(){
    const button = document.querySelector("#add-cards-btn")

    button.addEventListener("click", async () => {
        if (!document.querySelector("#dropdown-results").firstElementChild) { return }

        const query = document.querySelector("#dropdown-results").firstElementChild.textContent


        const card = await searchCardFuzzy(query)

        addCardToLibrary(card)

        document.querySelector("#add-cards-input").value = ""
        document.querySelector("#dropdown-results").classList.add("hide")
    })
}

async function cardAutoComplete() {
    const input = document.querySelector("#add-cards-input")

    input.addEventListener("input", async (event) => {
        const query = event.target.value
        const cards = await searchAutoComplete(query)

        renderAutoCompleteResults(cards)

    })
}

function renderAutoCompleteResults(input) {

    const resultsBox = document.querySelector("#dropdown-results")
    const cards = input?.data?.slice(0,5) ?? []
    resultsBox.replaceChildren()

    if (cards.length === 0){
        resultsBox.classList.add("hide")
        return
    }
    resultsBox.classList.remove("hide")

    resultsBox.innerHTML = cards
        .map(autocompleteResults)
        .join("")
}

function renderAutoCompleteResultsClick() {
    const resultsBox = document.querySelector("#dropdown-results")
    resultsBox.addEventListener("click", async (e) => {
            const result = e.target.closest("p")
            
            if (!result) { return }

            const query = result.textContent
            const card = await searchCardFuzzy(query)

            addCardToLibrary(card)

            resultsBox.value = ""
            document.querySelector("#add-cards-input").value = ""
            console.log(document.querySelector("#add-cards-input").value)

            resultsBox.classList.add("hide")
    })
}

function renderCardActions() {

    const cardBox = document.querySelector(".card-box")

    cardBox.addEventListener("click", (e) => {
        const button = e.target.closest("button")
        if (!button) { return }
        
        const article = button.closest("article.card")
        const cardID = article.id
        const card = cardList.find((item) => item.id == cardID)

        if (!card) { return }

        switch (button.dataset.action){
            case "deck-add" :
                const select = article.querySelector(".deck-select")

                select.hidden = !select.hidden

                if (!select.hidden){
                    select.focus()
                }


                return
            case "add" :
                card.quantity +=1
                break

            case "remove" :
                card.quantity -= 1

                if (card.quantity <= 0){
                    const newList = cardList.filter((item) => item.id != cardID)
                    setCardsList(newList)
                }
            
        
                break
            case "delete" :
                const newList = cardList.filter((item) => item.id != cardID)
                setCardsList(newList)
                
                break
        }
        
        renderCard()
        renderCardsAvailableCount()
        saveCardsLocalStorage()

    })
}

function renderDeckSelectDropdown() {
    const cardBox = document.querySelector(".card-box")
    cardBox.addEventListener("change", (event) => {
    if (!event.target.matches(".deck-select")) return;

    const select = event.target;
    const article = select.closest("article.card");
    const deckID = select.value;
    const cardID = article.id;

    if (!deckID) return;

    addCardToDeck(cardID, deckID);
    saveDecksLocalStorage()


    select.value = "";
    select.hidden = true;
});
}

function closeDeckDropDown() {
    document.querySelectorAll(".deck-select").forEach((select) => {
        select.hidden = true
    })
}

function handleClickOutsideDropDown(event) {
    const selectedDropdown = event.target.closest(".deck-select")
    const clickedToggle = event.target.closest('[data-action="deck-add"]');

    if (!selectedDropdown && !clickedToggle) {
        closeDeckDropDown();
    }
}

function addCardToDeck(cardID, deckID){
    const deck = decks.find(deck => deck.id == deckID)
    const card = cardList.find(card => card.id == cardID)

    let cardInDeck = deck.cards.find(deckCard => deckCard.id == card.id)    

    if (cardInDeck) {
        cardInDeck.quantity++
        deck.cardCount++
        return
    }

    card.quantity = 1
    deck.cardCount++
    deck.cards.push(card)
}

function renderCardsAvailableCount(){
    decks.forEach(deck => {

        let cardsAvailable = 0
        deck.cards.forEach(deckCard => {
                const cardInLibrary = cardList.find(card => card.id == deckCard.id)
                if (cardInLibrary) {
                    cardsAvailable += cardInLibrary.quantity
                }
            //check if deckcard is in library, if so,
            // take the quantity and add it to the cards availabile
        })

        deck.libraryCardCount = cardsAvailable
        console.log(deck.id, deck.libraryCardCount)
        saveDecksLocalStorage()

    })
}

function renderFilter(){
    const filterBox = document.querySelector(".search-bar")
    filterBox.innerHTML = ""
}


function init(){
    getCardsLocalStorage()
    getDecksLocalStorage()

    renderAddCard()
    renderCard()
    cardAutoComplete()
    renderAutoCompleteResultsClick()
    renderCardActions()   
    renderFilter()
    renderDeckSelectDropdown()
    document.addEventListener("click", handleClickOutsideDropDown)
}
init()