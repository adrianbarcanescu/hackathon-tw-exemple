// 047 - Expresii regulate: O expresie regulata (/model/modificatori) descrie un tipar de text. Modificatori: i (fara majuscule), g (global), m (multiline). Metode: test, exec, search, replace, match.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const text = "Vizitează W3Schools! Vizitează Microsoft!";
// /.../ = expresie regulata (sablon de cautare in text); g = toate potrivirile, i = fara diferenta
// intre litere mari si mici
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .search = partea de dupa ? din adresa / cautare in text
afiseazaRezultat("search /w3schools/i:", text.search(/w3schools/i));
// .replace(cauta, inlocuieste) = inlocuieste prima potrivire
afiseazaRezultat("replace /microsoft/i:", text.replace(/microsoft/i, "Google"));
// .match(regex) = potrivirile expresiei regulate
afiseazaRezultat("match /vizitează/gi:", text.match(/vizitează/gi));
// .test(text) = true daca expresia regulata se potriveste
afiseazaRezultat("test /e/:", /e/.test("Cele mai bune"));
// .exec(text) = cauta o potrivire si intoarce detaliile
afiseazaRezultat("exec:", /\d+/.exec("Am 25 de ani")[0]);

// Validare simpla de email
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// function = defineste o functie (bloc de cod reutilizabil)
// valideaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function valideaza() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  const v = document.getElementById("e").value;
  // .textContent = textul din interiorul elementului
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  document.getElementById("r").textContent = email.test(v) ? "✔ email valid" : "✘ email invalid";
}
