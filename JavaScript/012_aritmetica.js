// 012 - Aritmetica JavaScript: Operatori aritmetici: + - * / % (rest) ** (putere) ++ (increment) -- (decrement). Ordinea operatiilor: paranteze, apoi * / %, apoi + -.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x = 10;
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("10 + 5 =", x + 5);
afiseazaRezultat("10 / 4 =", x / 4);
// % = restul impartirii
afiseazaRezultat("10 % 4 =", x % 4); // restul impartirii
// ** = ridicare la putere
afiseazaRezultat("2 ** 10 =", 2 ** 10);
// ++ / -- = creste / scade valoarea cu 1
x++;
afiseazaRezultat("după x++:", x);
x--;
afiseazaRezultat("după x--:", x);
afiseazaRezultat("100 + 50 * 3 =", 100 + 50 * 3);
afiseazaRezultat("(100 + 50) * 3 =", (100 + 50) * 3);
