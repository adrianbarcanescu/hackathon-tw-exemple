// 042 - Bucla while: while (conditie) { ... } repeta cat timp conditia este adevarata. do { ... } while (conditie) executa cel putin o data.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let i = 0;
// while = repeta blocul cat timp conditia este adevarata
while (i < 3) {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("while:", i);
  // ++ / -- = creste / scade valoarea cu 1
  i++; // fara incrementare bucla ar fi infinita
}
let j = 10;
// do ... while = executa blocul o data, apoi il repeta cat timp conditia este adevarata
do {
  afiseazaRezultat("do-while rulează o dată chiar dacă j =", j);
  j++;
} while (j < 5);

// Exemplu: cati ani pana dublam o suma cu 7% dobanda
let suma = 1000,
  ani = 0;
while (suma < 2000) {
  // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
  suma *= 1.07;
  ani++;
}
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
afiseazaRezultat(`Dublare după ${ani} ani`);
