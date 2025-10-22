    import { NoteCard } from "./NoteCard.js";

    export function NotesList(container) {
    const renderAll = (notes, onSelect, onDelete) => {
        container.innerHTML = "";
        if (notes.length === 0) {
        container.innerHTML = '<p class="text-muted">Aucune note pour l’instant.</p>';
        return;
        }
        notes.forEach(n => container.appendChild(NoteCard(n, onSelect, onDelete)));
    };

    return { renderAll };
    }
