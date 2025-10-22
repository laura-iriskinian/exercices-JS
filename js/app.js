document.addEventListener("DOMContentLoaded", () => {
const form = document.getElementById("note-form");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const listContainer = document.getElementById("notes-list");
const error = document.getElementById("error");
const submitBtn = document.getElementById("submit-btn");
const sortSelect = document.getElementById("sort-select");

let notes = loadNotes();
let editingId = null;

renderAll();

// --- Gestion du formulaire ---
form.addEventListener("submit", e => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();

    if (!title) {
    error.textContent = "Le titre est obligatoire.";
    return;
    }
    error.textContent = "";

    if (editingId) {
    // Modifier une note existante
    notes = notes.map(n => n.id === editingId ? { ...n, title, description } : n);
    editingId = null;
    submitBtn.textContent = "Créer";
    form.classList.remove("edit-mode");
    } else {
    // Créer une nouvelle note
    const id = Date.now().toString();
    notes.push({ id, title, description });
    }

    saveNotes(notes);
    renderAll();
    form.reset();
});

// --- Tri dynamique ---
sortSelect.addEventListener("change", () => renderAll());

// --- Fonctions ---
function handleSelect(note) {
    editingId = note.id;
    titleInput.value = note.title;
    descInput.value = note.description;
    submitBtn.textContent = "Mettre à jour";
    form.classList.add("edit-mode");
}

function handleDelete(id) {
    notes = notes.filter(n => n.id !== id);
    saveNotes(notes);
    renderAll();

    if (editingId === id) {
    editingId = null;
    submitBtn.textContent = "Créer";
    form.classList.remove("edit-mode");
    form.reset();
    }
}

function renderAll() {
    listContainer.innerHTML = "";
    if (notes.length === 0) {
    listContainer.innerHTML = '<p class="text-muted">Aucune note pour l’instant.</p>';
    return;
    }

    // Tri selon le select
    let sortedNotes = [...notes];
    switch (sortSelect.value) {
    case "date-desc":
        sortedNotes.sort((a, b) => b.id - a.id);
        break;
    case "date-asc":
        sortedNotes.sort((a, b) => a.id - b.id);
        break;
    case "title-asc":
        sortedNotes.sort((a, b) => a.title.localeCompare(b.title));
        break;
    case "title-desc":
        sortedNotes.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    // Création des cartes
    sortedNotes.forEach(note => {
    const card = document.createElement("div");
    card.className = "card shadow-sm";
    card.style.width = "220px";
    card.style.margin = "10px";
    card.innerHTML = `
        <div class="card-body position-relative">
        <h5 class="card-title">${note.title}</h5>
        <p class="card-text">${note.description || ""}</p>
        <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-2 delete-btn">X</button>
        </div>
    `;

    // Cliquer sur la carte pour modifier
    card.addEventListener("click", () => handleSelect(note));

    // Bouton Supprimer
    card.querySelector(".delete-btn").addEventListener("click", e => {
        e.stopPropagation();
        handleDelete(note.id);
    });

    listContainer.appendChild(card);
    });
}

// --- LocalStorage ---
function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
    try {
    return JSON.parse(localStorage.getItem("notes")) || [];
    } catch {
    return [];
    }
}
});
