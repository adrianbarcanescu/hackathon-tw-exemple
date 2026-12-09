// 056 - Depanarea codului: Depanare: console.log/table/error in consola browserului (F12), puncte de oprire (breakpoints) in tab-ul Sources si cuvantul-cheie debugger, care opreste executia cand DevTools este deschis.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// calcul = numele functiei/metodei definite aici; in paranteze sunt parametrii
function calcul(a, b) {
  // console = consola browserului (se deschide cu F12)
  // .log(...) = scrie valori in consola
  console.log("calcul primește", a, b);
  // .table(date) = afiseaza datele ca tabel in consola
  console.table([{ a, b, suma: a + b }]);
  // debugger = opreste executia in instrumentele de depanare (F12)
  debugger; // executia se opreste aici daca DevTools (F12) este deschis
  // return = intoarce rezultatul functiei si o opreste
  return a + b;
}
// porneste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function porneste() {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // calcul(...) = apeleaza functia calcul, definita in acest exemplu
  afiseazaRezultat("Rezultat:", calcul(5, 6), "— vezi consola (F12)");
  // .error = eroare (mesaj in consola sau proprietatea erorii)
  console.error("Exemplu de mesaj de eroare");
  // .warn(...) = scrie un avertisment in consola
  console.warn("Exemplu de avertisment");
}
