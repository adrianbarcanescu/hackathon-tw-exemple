// 158 - Referinta JavaScript: Referinta completa a obiectelor JavaScript si HTML DOM. Exemplul listeaza dinamic proprietatile si metodele obiectelor incorporate (Array, String, Math, Date, Number, Object, JSON, document), ca un mini-index de referinta.

// const = declara o constanta (nu poate fi reatribuita)
const obiecte = {
  // Array = constructorul tablourilor
  // .prototype = prototipul comun al obiectelor create de constructor
  "Array.prototype": Array.prototype,
  // String(x) = converteste x in text
  "String.prototype": String.prototype,
  // Math = obiect cu constante si functii matematice
  Math,
  // Date = obiect pentru lucrul cu date calendaristice si ore
  "Date.prototype": Date.prototype,
  // Number(x) = converteste x in numar
  Number,
  // Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
  Object,
  // JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
  JSON,
  // Promise = obiect pentru un rezultat care va veni mai tarziu
  "Promise.prototype": Promise.prototype
};
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const sel = document.getElementById("obj");
// .innerHTML = continutul HTML din interiorul elementului
// .keys() = cheile (numele proprietatilor)
sel.innerHTML = Object.keys(obiecte)
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  .map(n => `<option>${n}</option>`)
  // .join(separator) = uneste elementele tabloului intr-un text
  .join("");
// function = defineste o functie (bloc de cod reutilizabil)
// listeaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function listeaza() {
  // .getOwnPropertyNames(obiect) = numele tuturor proprietatilor proprii
  // .value = valoarea campului / elementului
  const membri = Object.getOwnPropertyNames(obiecte[sel.value])
    // .filter(f) = tablou nou doar cu elementele pentru care f intoarce true
    // !== = diferit strict (valoare sau tip diferit)
    .filter(m => m !== "constructor")
    // .sort() = sorteaza tabloul (ca text, daca nu primeste functie de comparare)
    .sort();
  document.getElementById("lista").innerHTML = membri
    .map(m => `<li><code>${m}</code></li>`)
    .join("");
  // .textContent = textul din interiorul elementului
  // .length = lungimea (numarul de caractere sau de elemente)
  document.getElementById("nr").textContent = membri.length + " membri";
}
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
sel.addEventListener("change", listeaza);
// listeaza(...) = apeleaza functia listeaza, definita in acest exemplu
listeaza();
