// 069 - Istoria JavaScript: Istoric: creat de Brendan Eich in 1995 la Netscape (in 10 zile), standardizat ECMA in 1997 (ES1), ES5 in 2009, ES6 in 2015, apoi versiuni anuale. Exemplul afiseaza o cronologie generata din date.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const cronologie = [
  [1995, "Brendan Eich creează JavaScript la Netscape"],
  [1997, "ECMAScript 1 – primul standard"],
  [1999, "ECMAScript 3"],
  [2009, "ECMAScript 5"],
  [2015, "ECMAScript 6 (ES2015)"],
  [2016, "Încep versiunile anuale (ES2016, ES2017 ...)"]
];
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("timp").innerHTML = cronologie
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  .map(([an, text]) => `<li><b>${an}</b> – ${text}</li>`)
  // .join(separator) = uneste elementele tabloului intr-un text
  .join("");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
// .getFullYear() = anul (4 cifre)
afiseazaRezultat("Ani de la creare:", new Date().getFullYear() - 1995);
