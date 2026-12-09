// 014 - Tipuri de date: Tipuri primitive: string, number, bigint, boolean, undefined, null, symbol. Tipul object include obiecte, tablouri, date. Tipurile sunt dinamice.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const valori = [
  "Text",
  42,
  3.14,
  12345678901234567890n,
  // true = valoarea booleana adevarat
  true,
  // undefined = variabila fara valoare atribuita
  undefined,
  // null = valoare goala, setata intentionat
  null,
  // Symbol = valoare unica, folosita ca cheie
  Symbol("id"),
  { nume: "Ion" },
  [1, 2, 3],
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  new Date()
];
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
for (const v of valori)
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat(
    // typeof = intoarce tipul unei valori, ca text
    typeof v,
    "→",
    // .toString() = transforma valoarea in text
    // === = egalitate stricta (aceeasi valoare si acelasi tip)
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    // || = SAU logic
    typeof v === "symbol" || typeof v === "bigint" ? v.toString() : v
  );

// let = declara o variabila vizibila doar in blocul { } curent
let x = 5; // number
x = "cinci"; // acum string (tip dinamic)
afiseazaRezultat("tip nou:", typeof x);
