// 029 - Obiectul Date: new Date() creeaza data curenta; se poate crea si din an, luna (0-11!), zi, ora... sau dintr-un sir ori din milisecunde de la 1 ianuarie 1970.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
afiseazaRezultat("acum:", new Date());
afiseazaRezultat("an, lună(0-11), zi:", new Date(2026, 11, 4, 10, 30));
afiseazaRezultat("din șir:", new Date("2026-12-04"));
afiseazaRezultat("din milisecunde (0):", new Date(0));
// const = declara o constanta (nu poate fi reatribuita)
const d = new Date();
// .toDateString() = data intr-un format citibil
afiseazaRezultat("toDateString:", d.toDateString());
afiseazaRezultat("toDateString:", d.toDateString());
// .toISOString() = data in format standard ISO
afiseazaRezultat("toISOString:", d.toISOString());
