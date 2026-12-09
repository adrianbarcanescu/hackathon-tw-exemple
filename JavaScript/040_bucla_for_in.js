// 040 - Bucla for in: for (cheie in obiect) parcurge numele proprietatilor unui obiect. Pe tablouri e de evitat (ordinea nu e garantata); acolo se foloseste for...of sau forEach.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const persoana = { prenume: "Ion", nume: "Pop", varsta: 25 };
// for = bucla care repeta un bloc de cod
// in = verifica daca o proprietate exista in obiect / parcurge cheile in for...in
for (const cheie in persoana) {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat(cheie, "=", persoana[cheie]);
}
const numere = [45, 4, 9];
for (const index in numere) afiseazaRezultat("index", index, "→", numere[index]); // index este sir!
