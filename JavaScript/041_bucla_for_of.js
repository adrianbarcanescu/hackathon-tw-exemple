// 041 - Bucla for of: for (valoare of iterabil) parcurge valorile oricarui obiect iterabil: tablou, sir, Map, Set.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const masini = ["BMW", "Volvo", "Mini"];
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
for (const m of masini) afiseazaRezultat("mașină:", m);

for (const litera of "Salut") afiseazaRezultat("literă:", litera);

// new = creeaza un obiect nou cu ajutorul unui constructor
// Map = colectie de perechi cheie-valoare (cheia poate fi orice tip)
const preturi = new Map([
  ["mere", 5],
  ["pere", 7]
]);
for (const [fruct, pret] of preturi) afiseazaRezultat(fruct, pret, "lei");
