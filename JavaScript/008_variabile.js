// 008 - Variabile JavaScript: Variabilele pastreaza date. Se declara cu let, const sau (vechi) var. Reguli pentru nume: incep cu litera, $ sau _; sunt sensibile la litere mari/mici.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let pret1 = 5;
let pret2 = 6;
let total = pret1 + pret2;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("Total:", total);

// const = declara o constanta (nu poate fi reatribuita)
const PI = 3.14; // valoare care nu se schimba
let persoana = "Ion",
  varsta = 30; // mai multe pe o linie
let nedefinit; // fara valoare -> undefined
afiseazaRezultat(persoana, varsta, nedefinit);
let $pret = 10,
  _tva = 0.19; // $ si _ sunt permise
afiseazaRezultat("Cu TVA:", $pret * (1 + _tva));
