// 018 - Siruri de caractere: Sirurile se scriu intre ghilimele simple, duble sau backtick. length da lungimea; \ (backslash) introduce caractere speciale.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let s1 = "Volvo XC60",
  s2 = "Volvo XC60";
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// === = egalitate stricta (aceeasi valoare si acelasi tip)
afiseazaRezultat(s1 === s2);
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("Lungime:", "ABCDEFGHIJKLMNOPQRSTUVWXYZ".length);
afiseazaRezultat('Ghilimele în șir: "Vikingii" din nord');
afiseazaRezultat("Apostrof: It's alright");
afiseazaRezultat("Linie nouă:\nal doilea rând");
// new = creeaza un obiect nou cu ajutorul unui constructor
// String(x) = converteste x in text
let obiect = new String("Ion"); // de evitat: obiect, nu primitiv
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat(typeof "Ion", typeof obiect, "Ion" === obiect);
