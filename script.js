// Eslatmalarni yuklash
function loadNotes() {
  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  const notesList = document.getElementById('notesList');
  notesList.innerHTML = '';

  notes.forEach(note => {
    const card = document.createElement('div');
    card.className = 'note-card';
    const p = document.createElement('p');
    p.textContent = note;
    card.appendChild(p);
    notesList.appendChild(card);
  });
}

// Yangi eslatma saqlash
function saveNote() {
  const noteInput = document.getElementById('noteInput');
  const noteText = noteInput.value.trim();

  if (noteText !== '') {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.push(noteText);
    localStorage.setItem('notes', JSON.stringify(notes));
    noteInput.value = '';
    loadNotes();
  }
}

// Dastur yuklanganda ishlaydi
window.onload = loadNotes;


function loadNotes() {
  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  const notesList = document.getElementById('notesList');
  notesList.innerHTML = '';

  notes.forEach((note, index) => {
    const card = document.createElement('div');
    card.className = 'note-card';

    const p = document.createElement('p');
    p.textContent = note;

    // O'chirish tugmasi yaratish
    const delBtn = document.createElement('button');
    delBtn.textContent = '×';
    delBtn.className = 'delete-btn';
    delBtn.title = "O'chirish";

    // Tugmaga bosilganda shu eslatmani o'chirish
    delBtn.onclick = () => {
      deleteNote(index);
    };

    card.appendChild(p);
    card.appendChild(delBtn);
    notesList.appendChild(card);
  });
}

function saveNote() {
  const noteInput = document.getElementById('noteInput');
  const noteText = noteInput.value.trim();

  if (noteText !== '') {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.push(noteText);
    localStorage.setItem('notes', JSON.stringify(notes));
    noteInput.value = '';
    loadNotes();
  }
}

function deleteNote(index) {
  const notes = JSON.parse(localStorage.getItem('notes')) || [];
  notes.splice(index, 1);  // O'chirish
  localStorage.setItem('notes', JSON.stringify(notes));
  loadNotes();
}

window.onload = loadNotes;

