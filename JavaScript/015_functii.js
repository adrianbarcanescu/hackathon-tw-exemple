// 015 - Functii JavaScript: O functie este un bloc de cod reutilizabil, executat cand este apelata. Primeste parametri, intoarce un rezultat cu return; variabilele declarate in ea sunt locale.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// inmulteste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function inmulteste(a, b) {
  // a si b sunt parametri
  // return = intoarce rezultatul functiei si o opreste
  return a * b; // rezultatul functiei
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// inmulteste(...) = apeleaza functia inmulteste, definita in acest exemplu
afiseazaRezultat("4 × 3 =", inmulteste(4, 3));

// inCelsius = numele functiei/metodei definite aici; in paranteze sunt parametrii
function inCelsius(f) {
  return (5 / 9) * (f - 32);
}
// inCelsius(...) = apeleaza functia inCelsius, definita in acest exemplu
afiseazaRezultat("77°F =", inCelsius(77), "°C");
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("Funcția fără ():", typeof inCelsius); // referinta, nu apel

// local = numele functiei/metodei definite aici; in paranteze sunt parametrii
function local() {
  // let = declara o variabila vizibila doar in blocul { } curent
  let mesaj = "local";
  return mesaj;
}
// local(...) = apeleaza functia local, definita in acest exemplu
afiseazaRezultat(local(), "| mesaj în afară:", typeof mesaj);
