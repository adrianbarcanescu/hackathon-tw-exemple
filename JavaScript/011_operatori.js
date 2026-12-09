// 011 - Operatori JavaScript: Tipuri de operatori: aritmetici, de atribuire, de comparatie, logici, pe siruri, ternar (?:), typeof, instanceof.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let a = 10,
  b = 3;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// ** = ridicare la putere
// % = restul impartirii
afiseazaRezultat("a + b =", a + b, "| a % b =", a % b, "| a ** b =", a ** b);
// === = egalitate stricta (aceeasi valoare si acelasi tip)
// == = egalitate (cu conversie de tip)
afiseazaRezultat("a > b:", a > b, "| a === '10':", a === "10", "| a == '10':", a == "10");
// && = SI logic
// || = SAU logic
afiseazaRezultat("logic:", a > 5 && b < 5, a > 50 || b < 5, !(a > 5));
afiseazaRezultat("șiruri:", "Ion" + " " + "Pop", "| număr + șir:", 5 + "5");
// conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
afiseazaRezultat("ternar:", a > b ? "a e mai mare" : "b e mai mare");
// typeof = intoarce tipul unei valori, ca text
// instanceof = verifica daca obiectul este creat din clasa data
// Array = constructorul tablourilor
afiseazaRezultat("typeof:", typeof a, "| instanceof:", [] instanceof Array);
