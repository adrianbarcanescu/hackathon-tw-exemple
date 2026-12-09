// 023 - Metode pentru numere: Metode: toString, toFixed (zecimale), toPrecision, valueOf; conversie: Number(), parseInt(), parseFloat(); Number.isInteger, Number.isSafeInteger.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x = 9.656;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .toFixed(n) = numarul ca text, cu n zecimale
afiseazaRezultat("toFixed(2):", x.toFixed(2));
// .toPrecision(n) = numarul ca text, cu n cifre
afiseazaRezultat("toPrecision(2):", x.toPrecision(2));
// .toString() = transforma valoarea in text
afiseazaRezultat("toString():", (123).toString());
// Number(x) = converteste x in numar
afiseazaRezultat("Number('10.33'):", Number("10.33"), "| Number('Ion'):", Number("Ion"));
// true = valoarea booleana adevarat
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
afiseazaRezultat("Number(true):", Number(true), "| Number(new Date(0)):", Number(new Date(0)));
afiseazaRezultat(
  "parseInt('10 ani'):",
  // parseInt(text) = transforma textul in numar intreg
  parseInt("10 ani"),
  "| parseFloat('10.33 lei'):",
  // parseFloat(text) = transforma textul in numar zecimal
  parseFloat("10.33 lei")
);
// .isInteger(x) = true daca x este numar intreg
afiseazaRezultat("Number.isInteger(10.5):", Number.isInteger(10.5));
// .MAX_SAFE_INTEGER = cel mai mare intreg reprezentat sigur
afiseazaRezultat("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
