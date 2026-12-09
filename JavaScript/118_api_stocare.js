// 118 - API de stocare: localStorage (permanent) si sessionStorage (pana la inchiderea tab-ului): setItem, getItem, removeItem, clear, key, length. Obiectele se salveaza ca JSON.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// salveaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function salveaza() {
  // const = declara o constanta (nu poate fi reatribuita)
  // JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
  // .parse(text) = transforma textul (JSON sau data) intr-o valoare
  // localStorage = stocare in browser fara data de expirare
  // .getItem(cheie) = citeste valoarea salvata
  // || = SAU logic
  const sarcini = JSON.parse(localStorage.getItem("sarcini") || "[]");
  // .push(x) = adauga x la sfarsitul tabloului
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  sarcini.push(document.getElementById("s").value);
  // .setItem(cheie, valoare) = salveaza o valoare
  // .stringify(obiect) = transforma obiectul in text JSON
  localStorage.setItem("sarcini", JSON.stringify(sarcini)); // obiect -> text JSON
  // arata(...) = apeleaza functia arata, definita in acest exemplu
  arata();
}
// goleste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function goleste() {
  // .removeItem(cheie) = sterge valoarea salvata
  localStorage.removeItem("sarcini");
  arata();
}
// arata = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arata() {
  const sarcini = JSON.parse(localStorage.getItem("sarcini") || "[]");
  // .innerHTML = continutul HTML din interiorul elementului
  document.getElementById("lista").innerHTML = sarcini
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
    // .replace(cauta, inlocuieste) = inlocuieste prima potrivire
    // => = functie sageata (arrow function): (parametri) => corpul functiei
    .map(s => `<li>${s.replace(/</g, "&lt;")}</li>`)
    // .join(separator) = uneste elementele tabloului intr-un text
    .join("");
}
// sessionStorage = stocare in browser pana la inchiderea tab-ului
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
// .toLocaleTimeString() = ora formatata dupa limba locala
sessionStorage.setItem("vizita", new Date().toLocaleTimeString("ro-RO"));
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("sessionStorage – vizită începută la:", sessionStorage.getItem("vizita"));
arata();
