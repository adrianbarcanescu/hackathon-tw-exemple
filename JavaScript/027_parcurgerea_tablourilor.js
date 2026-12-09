// 027 - Parcurgerea tablourilor: Metode de iterare: forEach, map (transforma), filter (filtreaza), reduce (aduna intr-o valoare), every, some, find, findIndex, Array.from, entries, keys.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const n = [45, 4, 9, 16, 25];
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// .forEach(f) = apeleaza f pentru fiecare element
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// => = functie sageata (arrow function): (parametri) => corpul functiei
n.forEach((v, i) => afiseazaRezultat(`forEach: n[${i}] = ${v}`));
afiseazaRezultat(
  "map ×2:",
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  n.map(v => v * 2)
);
afiseazaRezultat(
  "filter > 18:",
  // .filter(f) = tablou nou doar cu elementele pentru care f intoarce true
  n.filter(v => v > 18)
);
afiseazaRezultat(
  "reduce suma:",
  // .reduce(f, initial) = reduce tabloul la o singura valoare
  n.reduce((total, v) => total + v, 0)
);
afiseazaRezultat(
  "every > 3:",
  // .every(f) = true daca toate elementele respecta conditia
  n.every(v => v > 3),
  "| some > 40:",
  // .some(f) = true daca macar un element respecta conditia
  n.some(v => v > 40)
);
afiseazaRezultat(
  "find > 18:",
  // .find(f) = primul element pentru care f intoarce true
  n.find(v => v > 18),
  "| findIndex:",
  // .findIndex(f) = pozitia primului element pentru care f intoarce true
  n.findIndex(v => v > 18)
);
// Array = constructorul tablourilor
// .from(x) = creeaza un tablou dintr-un obiect iterabil
afiseazaRezultat("Array.from('ABC'):", Array.from("ABC"));
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
// .entries() = perechile [cheie, valoare]
// if = executa blocul doar daca conditia este adevarata
for (const [i, v] of n.entries()) if (i < 2) afiseazaRezultat("entries:", i, v);
