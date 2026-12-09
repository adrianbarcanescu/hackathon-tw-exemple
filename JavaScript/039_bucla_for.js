// 039 - Bucla for: for (initializare; conditie; pas) { ... } repeta codul cat timp conditia este adevarata.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// for = bucla care repeta un bloc de cod
// let = declara o variabila vizibila doar in blocul { } curent
// ++ / -- = creste / scade valoarea cu 1
for (let i = 0; i < 5; i++) {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("Numărul", i);
}
// const = declara o constanta (nu poate fi reatribuita)
const masini = ["BMW", "Volvo", "Saab", "Ford"];
// .length = lungimea (numarul de caractere sau de elemente)
for (let i = 0, len = masini.length; i < len; i++) {
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  afiseazaRezultat(`masini[${i}] = ${masini[i]}`);
}
let suma = 0;
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
for (let i = 1; i <= 100; i++) suma += i;
afiseazaRezultat("Suma 1..100 =", suma);
