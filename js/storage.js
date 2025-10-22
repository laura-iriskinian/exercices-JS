    export function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
    }

    export function loadNotes() {
    try {
        return JSON.parse(localStorage.getItem("notes")) || [];
    } catch {
        return [];
    }
    }
