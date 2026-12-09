// 068 - JavaScript in IE si Edge: Internet Explorer nu mai este suportat; Edge modern se bazeaza pe Chromium si suporta JavaScript modern. Abordarea corecta: detectarea functionalitatilor (nu a browserului) si, la nevoie, polyfill-uri.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// navigator = informatii despre browser
// .userAgent = textul de identificare al browserului
afiseazaRezultat("userAgent:", navigator.userAgent);

// Polyfill: adaugam o metoda doar daca lipseste
// if = executa blocul doar daca conditia este adevarata
// Array = constructorul tablourilor
// .prototype = prototipul comun al obiectelor create de constructor
// .ultimul = proprietate/metoda definita in acest exemplu
if (!Array.prototype.ultimul) {
  // function = defineste o functie (bloc de cod reutilizabil)
  Array.prototype.ultimul = function () {
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .length = lungimea (numarul de caractere sau de elemente)
    return this[this.length - 1];
  };
}
afiseazaRezultat("metodă adăugată prin polyfill:", [1, 2, 3].ultimul());
afiseazaRezultat(
  "fetch disponibil:",
  // in = verifica daca o proprietate exista in obiect / parcurge cheile in for...in
  // window = obiectul fereastra browserului (obiectul global)
  "fetch" in window,
  "| Promise:",
  // typeof = intoarce tipul unei valori, ca text
  // Promise = obiect pentru un rezultat care va veni mai tarziu
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  typeof Promise === "function"
);
