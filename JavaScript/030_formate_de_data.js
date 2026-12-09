// 030 - Formate de data: Formate de intrare: ISO (2026-12-04, recomandat), scurt (12/04/2026), lung (Dec 04 2026). Date.parse() intoarce milisecunde; toDateString() afiseaza data intr-un format citibil.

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
afiseazaRezultat("ISO dată:", new Date("2026-12-04"));
afiseazaRezultat("ISO cu oră (UTC):", new Date("2026-12-04T12:00:00Z"));
afiseazaRezultat("scurt MM/DD/YYYY:", new Date("12/04/2026"));
afiseazaRezultat("lung:", new Date("Dec 04 2026"));
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
afiseazaRezultat("Date.parse:", Date.parse("2026-12-04"));
// .toDateString() = data intr-un format citibil
afiseazaRezultat("toDateString:", new Date(2026, 11, 4).toDateString());
