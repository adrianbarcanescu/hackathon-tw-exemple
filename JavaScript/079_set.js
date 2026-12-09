// 079 - Obiectul Set: Set pastreaza valori unice (fara duplicate). Metode: add, has, delete, size, forEach. Util pentru eliminarea duplicatelor dintr-un tablou.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Set = colectie de valori unice
const litere = new Set(["a", "b", "c"]);
// .add(x) = adauga x in Set / clasa in classList
litere.add("d");
litere.add("a"); // duplicat: ignorat
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .size = numarul de elemente din Map/Set
// ATENTIE (D-03): .size nu apare in documentatia incarcata; se cere documentatia aferenta
// .has(x) = true daca exista x
// ATENTIE (D-03): .has nu apare in documentatia incarcata; se cere documentatia aferenta
afiseazaRezultat("size:", litere.size, "| has('b'):", litere.has("b"));
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
for (const l of litere) afiseazaRezultat("valoare:", l);
// .new = proprietate a obiectului
// ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele intr-un
// tablou
const unice = [...new Set([1, 2, 2, 3, 3, 3])];
afiseazaRezultat("fără duplicate:", unice);
