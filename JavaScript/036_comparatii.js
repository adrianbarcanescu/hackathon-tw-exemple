// 036 - Comparatii si operatori logici: Comparatie: == (valoare), === (valoare si tip), != , !==, >, <, >=, <=. Logici: && (si), || (sau), ! (negatie), ?? (null coalescing).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x = 5;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// === = egalitate stricta (aceeasi valoare si acelasi tip)
// == = egalitate (cu conversie de tip)
afiseazaRezultat("x == '5':", x == "5", "| x === '5':", x === "5");
// !== = diferit strict (valoare sau tip diferit)
afiseazaRezultat("x != 8:", x != 8, "| x !== '5':", x !== "5");
afiseazaRezultat("x >= 5:", x >= 5);
// const = declara o constanta (nu poate fi reatribuita)
const varsta = 17;
// conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
afiseazaRezultat("poate vota:", varsta >= 18 ? "da" : "prea tânăr");
// && = SI logic
afiseazaRezultat("x > 1 && x < 10:", x > 1 && x < 10);
// || = SAU logic
afiseazaRezultat("x === 5 || x === 6:", x === 5 || x === 6);
afiseazaRezultat("!(x === 5):", !(x === 5));
afiseazaRezultat(
  "null ?? 'implicit':",
  // null = valoare goala, setata intentionat
  // ?? = foloseste valoarea din dreapta daca cea din stanga este null sau undefined
  null ?? "implicit",
  "| 0 || 'implicit':",
  0 || "implicit",
  "| 0 ?? 'implicit':",
  0 ?? "implicit"
);
afiseazaRezultat("'2' > '12' (șiruri):", "2" > "12", "| 2 > '12':", 2 > "12");
