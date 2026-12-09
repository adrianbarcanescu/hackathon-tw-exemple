// 045 - Conversia tipurilor: Conversie explicita: String(), Number(), Boolean(), parseInt(), toString(). Conversie automata: "5" + 2 -> "52", "5" * 2 -> 10.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// String(x) = converteste x in text
// .toString() = transforma valoarea in text
afiseazaRezultat("String(123):", String(123), "| (123).toString():", (123).toString());
afiseazaRezultat(
  "Number('3.14'):",
  // Number(x) = converteste x in numar
  Number("3.14"),
  "| Number(''):",
  Number(""),
  "| Number('99 88'):",
  Number("99 88")
);
afiseazaRezultat("unary +'5':", +"5");
// false = valoarea booleana fals
// true = valoarea booleana adevarat
afiseazaRezultat("Number(false):", Number(false), "| String(true):", String(true));
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
afiseazaRezultat("Number(new Date()):", Number(new Date()));
afiseazaRezultat(
  "conversie automată:",
  // null = valoare goala, setata intentionat
  5 + null,
  "| '5' + null:",
  "5" + null,
  "| '5' + 2:",
  "5" + 2,
  "| '5' - 2:",
  "5" - 2,
  "| '5' * '2':",
  "5" * "2"
);
