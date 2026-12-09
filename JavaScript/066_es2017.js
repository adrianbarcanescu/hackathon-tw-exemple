// 066 - JavaScript ES2017: ES2017: padStart/padEnd, Object.entries, Object.values, Object.getOwnPropertyDescriptors, virgula finala in parametri si async/await.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .padStart(lungime, caracter) = completeaza textul la inceput
// .padEnd(lungime, caracter) = completeaza textul la sfarsit
afiseazaRezultat("padStart:", "5".padStart(4, "0"), "| padEnd:", "5".padEnd(4, "x"));
// const = declara o constanta (nu poate fi reatribuita)
const persoana = { prenume: "Ion", varsta: 50 };
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
// .entries() = perechile [cheie, valoare]
afiseazaRezultat("entries:", Object.entries(persoana));
// .values() = valorile
afiseazaRezultat("values:", Object.values(persoana));
// new = creeaza un obiect nou cu ajutorul unui constructor
// Promise = obiect pentru un rezultat care va veni mai tarziu
// setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
// => = functie sageata (arrow function): (parametri) => corpul functiei
const asteapta = ms => new Promise(r => setTimeout(r, ms));
// async = functia lucreaza asincron si intoarce un Promise
// function = defineste o functie (bloc de cod reutilizabil)
// demo = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function demo() {
  afiseazaRezultat("async: încep...");
  // await = asteapta rezultatul unui Promise
  // asteapta(...) = apeleaza functia asteapta, definita in acest exemplu
  await asteapta(500); // asteapta fara sa blocheze pagina
  afiseazaRezultat("async: gata după 0,5 s");
}
// demo(...) = apeleaza functia demo, definita in acest exemplu
demo();
