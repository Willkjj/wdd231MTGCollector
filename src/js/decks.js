import { deckTemplate } from "./templates.js";
import { decks, addDeck, getDecksLocalStorage, setDecksList, saveCardsLocalStorage, saveDecksLocalStorage } from "./state.js"

//TODO: when delete deck button is pressed, delete deck & stop propagation to deckbuilder page

function renderDecks() {
    const deckBox = document.querySelector("#decks-list")

    const html = decks.map(deckTemplate).join("")

    deckBox.innerHTML = html

    renderDeleteBtn()

}

function renderDeleteBtn() {
    const btns = document.querySelectorAll(".delete-deck")

    btns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const article = btn.closest("article.deck")
            const deckID = article.id


            e.preventDefault()
            e.stopPropagation()

            const newDecks = decks.filter((deck) => deck.id !== deckID)
            setDecksList(newDecks)
            saveDecksLocalStorage()
            renderDecks()

        })
    })
}

function addDeckToDecks() {
    const name = document.querySelector("#name-input").value
    const format = document.querySelector("#format-input").value
    const description = document.querySelector("#description-input").value
    const uuid = crypto.randomUUID()

    const newdeck = {
        id: uuid,
        name: name,
        format: format,
        description: description,
        cardCount: 0,
        libraryCardCount: 0,
        cards: []

    }

    if (name == "" && format == "" && description == "") { return }
    addDeck(newdeck)

}

function handleNewDeckBtnClick() {
    const button = document.querySelector("button#add-deck-btn")
    const modal = document.querySelector(".modal")
    const modalFuzz = document.querySelector("#modal-fuzz")

    button.addEventListener("click", () => {
        modal.classList.remove("visually-hidden")
        modalFuzz.classList.remove("visually-hidden")
    })
}

function handleCloseModal() {
    handleAcceptClick()
    handleCloseButtonClick()
}

function handleAcceptClick() {
    const acceptBtn = document.querySelector("#accept")
    const modal = document.querySelector(".modal")
    const modalFuzz = document.querySelector("#modal-fuzz")

    acceptBtn.addEventListener("click", () => {
        modal.classList.add("visually-hidden")
        modalFuzz.classList.add("visually-hidden")
        addDeckToDecks()
        renderDecks()
        clearModalInputs()


    })
}
function handleCloseButtonClick() {
    const cancelBtn = document.querySelector("#cancel")
    const modal = document.querySelector(".modal")
    const modalFuzz = document.querySelector("#modal-fuzz")



    cancelBtn.addEventListener("click", () => {
        modal.classList.add("visually-hidden")
        modalFuzz.classList.add("visually-hidden")
        clearModalInputs()

    })
}

function handleModalFuzzClick() {
    const modalFuzz = document.querySelector("#modal-fuzz")
    const modal = document.querySelector(".modal")

    modalFuzz.addEventListener("click", () => {
        modal.classList.add("visually-hidden")
        modalFuzz.classList.add("visually-hidden")
        clearModalInputs()
    })

    modal.addEventListener("click", (e) => {
        e.stopPropagation()
    })



}
function clearModalInputs() {
    const nameInput = document.querySelector("#name-input")
    const formatInput = document.querySelector("#format-input")
    const descriptionInput = document.querySelector("#description-input")

    nameInput.value = ""
    formatInput.value = ""
    descriptionInput.value = ""

}



function renderModal() {
    handleNewDeckBtnClick()
    handleCloseModal()
    handleModalFuzzClick()
}

function init() {
    getDecksLocalStorage()
    renderModal()
    renderDecks()

}

init()

