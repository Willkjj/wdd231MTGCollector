const STORAGE_KEY = "mtgCollector.v1";

export function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const collection = Array.isArray(saved.collection) ? saved.collection : [];
    const decks = Array.isArray(saved.decks) ? saved.decks : [];

    let legacyCards = [];
    let legacyDecks = [];
    try {
      legacyCards = JSON.parse(localStorage.getItem("cardList") || "[]");
      legacyDecks = JSON.parse(localStorage.getItem("deckList") || "[]");
    } catch {}

    if (!Array.isArray(legacyCards)) legacyCards = [];
    if (!Array.isArray(legacyDecks)) legacyDecks = [];

    const mergedCollection = [...collection];
    legacyCards.forEach(card => {
      const key = card.key || card.id || `${card.name}|${card.set}|${card.collector_number}`;
      const existing = mergedCollection.find(item => (item.key || item.id) === key);
      if (existing) {
        existing.quantity = Math.max(existing.quantity || 0, card.quantity || 0);
      } else {
        mergedCollection.push({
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
        });
      }
    });

    return {
      collection: mergedCollection,
      decks: decks.length ? decks : legacyDecks
    };
  } catch {
    return { collection: [], decks: [] };
  }
}

export function saveData(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ collection: state.collection, decks: state.decks })
    );
    localStorage.setItem("cardList", JSON.stringify(
      state.collection.map(card => ({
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
      }))
    ));
    localStorage.setItem("deckList", JSON.stringify(state.decks));
    return true;
  } catch {
    return false;
  }
}
