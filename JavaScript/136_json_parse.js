// 136 - Metoda JSON.parse(): JSON.parse(text, reviver) transforma textul in obiect. Functia reviver poate converti valori (de ex. text -> Date). Tablourile JSON devin tablouri JavaScript.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const text = '{"nume":"Ana", "nascut":"2000-05-15", "note":[9, 10, 8]}';
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
// => = functie sageata (arrow function): (parametri) => corpul functiei
const obj = JSON.parse(text, (cheie, valoare) =>
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  cheie === "nascut" ? new Date(valoare) : valoare
);
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .nascut = proprietate a obiectului
// .getFullYear() = anul (4 cifre)
// .constructor = functia care a creat obiectul
// .name = numele
afiseazaRezultat("An naștere:", obj.nascut.getFullYear(), "| tip:", obj.nascut.constructor.name);
// .note = proprietate a obiectului
// .reduce(f, initial) = reduce tabloul la o singura valoare
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("Media notelor:", obj.note.reduce((a, b) => a + b) / obj.note.length);
// Functiile se pot transmite ca text si evalua (nerecomandat):
const cuFunctie = JSON.parse('{"calcul":"function (x) { return x * 2; }"}');
// .calcul = proprietate a obiectului
afiseazaRezultat("Funcția stocată ca text:", cuFunctie.calcul);
