// student list
let etudiants = JSON.parse(localStorage.getItem('etudiants')) || [];

// name: at least two capitalized words
const REGEX_NOM = /^[A-ZÀ-Ý][a-zà-ÿ]*(-[A-ZÀ-Ý][a-zà-ÿ]*)?(\s+[A-ZÀ-Ý][a-zà-ÿ]*(-[A-ZÀ-Ý][a-zà-ÿ]*)?)+$/;

// email format
const REGEX_EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// letters, digits, spaces only
const REGEX_MATIERE = /^[A-Za-zÀ-ÿ0-9]+(\s[A-Za-zÀ-ÿ0-9]+)*$/;

// number 0-20
const REGEX_NOTE = /^(20(\.0{1,2})?|([0-9]|1[0-9])(\.[0-9]{1,2})?)$/;

// positive integer
const REGEX_COEFFICIENT = /^[1-9][0-9]*$/;

function afficherErreur(champId, message) {
  document.getElementById('err-' + champId).textContent = message;
  document.getElementById(champId).classList.toggle('invalid', !!message);
}

function majTableau() {
  const tbody = document.getElementById('tableBody');
  tbody.replaceChildren();
  document.getElementById('emptyState').hidden = etudiants.length > 0;

  // save current state every time the table is refreshed
  localStorage.setItem('etudiants', JSON.stringify(etudiants));

  etudiants.forEach((e, index) => {
    const moyenne = ((parseFloat(e.note1) + parseFloat(e.note2)) / 2).toFixed(2);
    const tr = document.createElement('tr');
    [e.nomComplet, e.email, e.matiere, e.note1, e.note2, e.coefficient, moyenne]
      .forEach(valeur => {
        const td = document.createElement('td');
        td.textContent = valeur;
        tr.appendChild(td);
      });

    const actionCell = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'del-btn';
    deleteButton.textContent = 'Supprimer';
    deleteButton.dataset.index = index;
    actionCell.appendChild(deleteButton);
    tr.appendChild(actionCell);
    tbody.appendChild(tr);
  });

  // delete row handlers
  tbody.querySelectorAll('.del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      etudiants.splice(parseInt(btn.dataset.index, 10), 1);
      majTableau();
    });
  });
}

function ajouterEtudiant() {
  const nomComplet = document.getElementById('nomComplet').value.trim();
  const email = document.getElementById('email').value.trim();
  const matiere = document.getElementById('matiere').value.trim();
  const note1 = document.getElementById('note1').value.trim();
  const note2 = document.getElementById('note2').value.trim();
  const coefficient = document.getElementById('coefficient').value.trim();

  let valide = true;

  // reset errors
  ['nomComplet','email','matiere','note1','note2','coefficient'].forEach(id => afficherErreur(id, ''));

  if (!REGEX_NOM.test(nomComplet)) {
    afficherErreur('nomComplet', 'Le nom doit contenir au moins deux mots commençant chacun par une majuscule.');
    valide = false;
  }

  if (!REGEX_EMAIL.test(email)) {
    afficherErreur('email', 'Adresse email invalide.');
    valide = false;
  }

  if (!REGEX_MATIERE.test(matiere)) {
    afficherErreur('matiere', 'La matière ne doit contenir que des lettres, chiffres et espaces.');
    valide = false;
  }

  if (!REGEX_NOTE.test(note1)) {
    afficherErreur('note1', 'La note doit être un nombre entre 0 et 20.');
    valide = false;
  }

  if (!REGEX_NOTE.test(note2)) {
    afficherErreur('note2', 'La note doit être un nombre entre 0 et 20.');
    valide = false;
  }

  if (!REGEX_COEFFICIENT.test(coefficient)) {
    afficherErreur('coefficient', 'Le coefficient doit être un nombre entier positif.');
    valide = false;
  }

  const globalMsg = document.getElementById('globalMsg');

  if (!valide) {
    globalMsg.textContent = 'Veuillez corriger les champs en rouge.';
    return false;
  }

  // add and refresh table
  etudiants.push({ nomComplet, email, matiere, note1, note2, coefficient });
  majTableau();

  globalMsg.textContent = 'Étudiant ajouté avec succès !';
  document.getElementById('studentForm').reset();
  return true;
}

document.getElementById('studentForm').addEventListener('submit', function(evt) {
  evt.preventDefault();
  ajouterEtudiant();
});

majTableau();