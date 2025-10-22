    export function NoteForm(onSubmit) {
    const form = document.getElementById("note-form");
    const titleInput = form.querySelector("#title");
    const descInput = form.querySelector("#description");

    form.addEventListener("submit", e => {
        e.preventDefault();
        onSubmit({
        title: titleInput.value,
        description: descInput.value
        });
    });

    return {
        setValues({ title, description }) {
        titleInput.value = title;
        descInput.value = description;
        },
        reset() {
        form.reset();
        }
    };
    }
