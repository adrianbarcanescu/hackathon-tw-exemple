// 153 - Exemple pentru browser: Exemple BOM: window (dimensiuni), screen, location, history, navigator, timere si dialoguri.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(
  "Fereastră:",
  // innerWidth = latimea interioara a ferestrei, in pixeli
  // innerHeight = inaltimea interioara a ferestrei, in pixeli
  innerWidth + "×" + innerHeight,
  "| Ecran:",
  // screen = informatii despre ecranul utilizatorului
  // .width = latimea
  // .height = inaltimea
  screen.width + "×" + screen.height
);
// location = adresa (URL) paginii curente
// .pathname = calea fisierului din adresa
// .split(separator) = imparte textul intr-un tablou
// .pop() = scoate ultimul element al tabloului
afiseazaRezultat("Pagina:", location.pathname.split("/").pop());
// navigator = informatii despre browser
// .language = limba browserului
// history = istoricul de navigare al tab-ului
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("Limba browserului:", navigator.language, "| istoric:", history.length);
// let = declara o variabila vizibila doar in blocul { } curent
let sec = 0;
// const = declara o constanta (nu poate fi reatribuita)
// setInterval(functie, ms) = ruleaza functia repetat, la fiecare ms milisecunde
// => = functie sageata (arrow function): (parametri) => corpul functiei
const timer = setInterval(() => {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  // ++ / -- = creste / scade valoarea cu 1
  document.getElementById("sec").textContent = ++sec;
  // if = executa blocul doar daca conditia este adevarata
  // clearInterval(id) = opreste un setInterval
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  if (sec === 10) clearInterval(timer);
}, 1000);
