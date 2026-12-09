// 071 - Proprietatile obiectelor: Proprietati: acces cu . sau [ ], adaugare, stergere (delete), verificare (in), parcurgere cu for...in, obiecte imbricate.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const persoana = { prenume: "Ion", nume: "Pop", varsta: 50, adresa: { oras: "Iași" } };
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .prenume = proprietate/metoda definita in acest exemplu
// .adresa = proprietate/metoda definita in acest exemplu
// .oras = proprietate/metoda definita in acest exemplu
afiseazaRezultat(persoana.prenume, persoana["nume"], persoana.adresa.oras);
const cheie = "varsta";
afiseazaRezultat("acces cu variabilă:", persoana[cheie]);
// .nationalitate = proprietate/metoda definita in acest exemplu
persoana.nationalitate = "română"; // adaugare
// delete = sterge o proprietate dintr-un obiect
// .varsta = proprietate/metoda definita in acest exemplu
delete persoana.varsta; // stergere
afiseazaRezultat(
  "'varsta' in persoana:",
  // in = verifica daca o proprietate exista in obiect / parcurge cheile in for...in
  "varsta" in persoana,
  "| 'nationalitate' in persoana:",
  "nationalitate" in persoana
);
// for = bucla care repeta un bloc de cod
for (const k in persoana) afiseazaRezultat(" -", k);
