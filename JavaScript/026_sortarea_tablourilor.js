// 026 - Sortarea tablourilor: sort() sorteaza alfabetic (ca siruri); pentru numere e nevoie de o functie de comparare (a - b). reverse() inverseaza; o copie sortata se obtine cu [...tablou].sort(); obiectele se sorteaza dupa o proprietate.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const fructe = ["Banană", "Portocală", "Măr", "Mango"];
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .fructe = proprietate/metoda definita in acest exemplu
// .sort() = sorteaza tabloul (ca text, daca nu primeste functie de comparare)
// ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele intr-un
// tablou
afiseazaRezultat("sort:", [...fructe].sort());
// .reverse() = inverseaza ordinea elementelor
afiseazaRezultat("reverse după sort:", [...fructe].sort().reverse());
afiseazaRezultat("sort() pe o copie:", [...fructe].sort());

const numere = [40, 100, 1, 5, 25, 10];
// .numere = proprietate/metoda definita in acest exemplu
afiseazaRezultat("sort fără funcție (greșit):", [...numere].sort());
afiseazaRezultat(
  "crescător:",
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  [...numere].sort((a, b) => a - b)
);
afiseazaRezultat(
  "descrescător:",
  [...numere].sort((a, b) => b - a)
);
// Math = obiect cu constante si functii matematice
// .min(...) = cea mai mica valoare
// .max(...) = cea mai mare valoare
afiseazaRezultat("min / max:", Math.min(...numere), Math.max(...numere));

const masini = [
  { tip: "Volvo", an: 2016 },
  { tip: "Saab", an: 2001 },
  { tip: "BMW", an: 2010 }
];
// .an = proprietate/metoda definita in acest exemplu
masini.sort((a, b) => a.an - b.an);
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
// .tip = proprietate/metoda definita in acest exemplu
// .join(separator) = uneste elementele tabloului intr-un text
afiseazaRezultat("după an:", masini.map(m => `${m.tip} ${m.an}`).join(", "));
