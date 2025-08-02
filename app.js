function saveNote() {
  const input = document.getElementById('noteInput').value.trim();
  if (input === '') return;

  const notes = JSON.parse(localStorage.getItem('notes') || '[]');
  notes.push(input);
  localStorage.setItem('notes', JSON.stringify(notes));
  document.getElementById('noteInput').value = '';
  displayNotes();
}

function deleteNote(index) {
  const notes = JSON.parse(localStorage.getItem('notes') || '[]');
  notes.splice(index, 1);
  localStorage.setItem('notes', JSON.stringify(notes));
  displayNotes();
}

function displayNotes() {
  const notes = JSON.parse(localStorage.getItem('notes') || '[]');
  const container = document.getElementById('notesContainer');
  container.innerHTML = '';
  notes.forEach((note, i) => {
    const noteEl = document.createElement('div');
    noteEl.className = 'note';
    noteEl.innerHTML = `${note}<button onclick="deleteNote(${i})">Eliminar</button>`;
    container.appendChild(noteEl);
  });
}

window.onload = displayNotes;
