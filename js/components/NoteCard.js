    export function NoteCard(note, onSelect, onDelete) {
    const card = document.createElement("div");
    card.className = "card shadow-sm";
    card.innerHTML = `
        <div class="card-body position-relative">
        <h5 class="card-title">${note.title}</h5>
        <p class="card-text">${note.description || ""}</p>
        <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-2">X</button>
        </div>
    `;

    card.addEventListener("click", () => onSelect(note));
    card.querySelector("button").addEventListener("click", e => {
        e.stopPropagation();
        onDelete(note.id);
    });

    return card;
    }
