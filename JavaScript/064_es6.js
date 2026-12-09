// 064 - JavaScript ES6: ES6 (2015): let/const, functii sageata, clase, sabloane `${}`, destructurare, spread (...), parametri impliciti si rest, for...of, Map, Set, Promise, Symbol, module, includes, find.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const [a, b] = [1, 2]; // destructurare tablou
const { nume, varsta = 18 } = { nume: "Ion" }; // destructurare obiect cu implicit
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(a, b, nume, varsta);
// .n = proprietate/metoda definita in acest exemplu
// .reduce(f, initial) = reduce tabloul la o singura valoare
// => = functie sageata (arrow function): (parametri) => corpul functiei
// ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele intr-un
// tablou
const suma = (...n) => n.reduce((s, x) => s + x, 0); // parametru rest
// suma(...) = apeleaza functia suma, definita in acest exemplu
afiseazaRezultat("rest:", suma(1, 2, 3));
// Math = obiect cu constante si functii matematice
// .max(...) = cea mai mare valoare
afiseazaRezultat("spread:", Math.max(...[4, 9, 2]), [...[1, 2], ...[3]]);
// class = defineste o clasa (sablon pentru obiecte)
class Animal {
  // constructor = metoda rulata automat la crearea obiectului
  constructor(n) {
    // this = obiectul curent (cel care apeleaza codul)
    this.n = n;
  }
}
// new = creeaza un obiect nou cu ajutorul unui constructor
// Animal(...) = apeleaza functia Animal, definita in acest exemplu
afiseazaRezultat("clasă:", new Animal("Rex").n);
// Map = colectie de perechi cheie-valoare (cheia poate fi orice tip)
// .get(cheie) = valoarea pentru cheie
// Set = colectie de valori unice
// .size = numarul de elemente din Map/Set
// ATENTIE (D-03): .size nu apare in documentatia incarcata; se cere documentatia aferenta
afiseazaRezultat("Map/Set:", new Map([["x", 1]]).get("x"), new Set([1, 1, 2]).size);
afiseazaRezultat(
  "find/includes:",
  // .find(f) = primul element pentru care f intoarce true
  [5, 12, 8].find(x => x > 10),
  // .includes(x) = true daca x se gaseste in tablou/text
  "abc".includes("b")
);
// Promise = obiect pentru un rezultat care va veni mai tarziu
// setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
// .then(f) = ruleaza f cand Promise-ul se rezolva cu succes
new Promise(r => setTimeout(() => r("Promise rezolvat"), 300)).then(out);
