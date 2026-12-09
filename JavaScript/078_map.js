// 078 - Obiectul Map: Map pastreaza perechi cheie-valoare, cu chei de orice tip, in ordinea inserarii. Metode: set, get, has, delete, size, forEach, entries.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Map = colectie de perechi cheie-valoare (cheia poate fi orice tip)
const fructe = new Map([
  ["mere", 500],
  ["banane", 300]
]);
// .set(cheie, valoare) = adauga/modifica o pereche in Map
fructe.set("portocale", 200);
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .get(cheie) = valoarea pentru cheie
afiseazaRezultat("get('mere'):", fructe.get("mere"));
// .size = numarul de elemente din Map/Set
// ATENTIE (D-03): .size nu apare in documentatia incarcata; se cere documentatia aferenta
// .has(x) = true daca exista x
// ATENTIE (D-03): .has nu apare in documentatia incarcata; se cere documentatia aferenta
afiseazaRezultat("size:", fructe.size, "| has('banane'):", fructe.has("banane"));
// .delete(x) = sterge x
fructe.delete("banane");
// .forEach(f) = apeleaza f pentru fiecare element
// => = functie sageata (arrow function): (parametri) => corpul functiei
fructe.forEach((valoare, cheie) => afiseazaRezultat(cheie, "=", valoare));

const obiectCheie = { id: 1 };
const m = new Map([[obiectCheie, "valoare pentru obiect"]]); // cheie obiect
afiseazaRezultat(m.get(obiectCheie));
