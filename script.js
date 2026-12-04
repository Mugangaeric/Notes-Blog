
function showMessage(subject) {
    alert("Welcome to " + subject +
          "! Learning materials coming soon.");
}

function searchNotes() {
    let search = document.getElementById("search")
                       .value.toLowerCase();

    let notes = document.querySelectorAll(".note");

    notes.forEach(function(note) {
        let content = note.innerText.toLowerCase();

        if (content.includes(search)) {
            note.style.display = "block";
        } else {
            note.style.display = "none";
        }
    });
}
