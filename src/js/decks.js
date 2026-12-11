import { deckTemplate } from "./templates.js";
import { decks, addDeck, getDecksLocalStorage, setDecksList, saveCardsLocalStorage, saveDecksLocalStorage } from "./state.js"
import { createHeader } from "./header.js";
import { hideToast } from "./toast.js";

//TODO: when delete deck button is pressed, delete deck & stop propagation to deckbuilder page

function renderDecks() {
    const deckBox = document.querySelector("#decks-list")

    const html = decks.map(deckTemplate).join("")

    deckBox.innerHTML = html

    renderDeleteBtn()
    createHeader()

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
    let name = document.querySelector("#name-input").value
    let format = document.querySelector("#format-input").value
    let description = document.querySelector("#description-input").value

    if (!handleFormVerification()) {
        return
    }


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


    addDeck(newdeck)
    hideToast()
}

function handleFormVerification() {
    let name = document.querySelector("#name-input").value
    let format = document.querySelector("#format-input").value
    const errorBox = document.querySelector(".modal-error-box")

    errorBox.innerHTML = ""

    let verified = false
    const validFormats = [
        "Commander",
        "Booster Draft",
        "Pick-Two Draft",
        "Standard",
        "Pioneer",
        "Modern",
        "Sealed Deck",
        "Alchemy",
        "Historic",
        "Timeless",
        "Commander Limited",
        "Pauper",
        "Brawl",
        "Conspiracy",
        "Two-Headed Giant",
        "Legacy",
        "Vintage",
        "Planechase",
        "Archenemy",
        "Archenemy Commander",
        "Oathbreaker",
        "Team Booster Draft",
        "Team Sealed Deck",
        "Freeform",
        "Momir Basic",
        "Commander 1v1"
    ]

    let formatFound = validFormats.find((x) => ( x.toLowerCase() == format.toLowerCase().trim()))



    if (name != "" && formatFound) { verified = true }
    else {

        if (name == "") { formError("Name cannot be blank!") }
        if (!formatFound) { formError("Please choose a valid format, such as Standard") }

    }
    return verified
}

function formError(string) {
    const errorBox = document.querySelector(".modal-error-box")
    const html = `<p class="error-msg">Error: ${string}</p>`
    
    errorBox.innerHTML += html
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
        if (!handleFormVerification()) { return }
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
    const errorBox = document.querySelector(".modal-error-box") 

    nameInput.value = ""
    formatInput.value = ""
    descriptionInput.value = ""
    errorBox.innerHTML = ""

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

