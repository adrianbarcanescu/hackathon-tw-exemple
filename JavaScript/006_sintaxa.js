// 006 - Sintaxa JavaScript: Valori fixe (literali: numere, siruri) si variabile; operatori; expresii; cuvinte-cheie; identificatori (litere, $, _); JavaScript face diferenta intre litere mari si mici.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(10.5, 1001); // literali numerici
afiseazaRezultat("Ion", "Maria"); // literali sir
// let = declara o variabila vizibila doar in blocul { } curent
let x = 5 * (10 + 2); // expresie
afiseazaRezultat("x =", x);
let nume = "Ana",
  Nume = "Mihai"; // nume si Nume sunt variabile diferite
afiseazaRezultat(nume, Nume);
afiseazaRezultat("Ion" + " " + "Pop"); // concatenare
