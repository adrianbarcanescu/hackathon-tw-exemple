// 092 - Async si await: async face o functie sa intoarca un Promise; await asteapta un Promise in interiorul ei. Erorile se trateaza cu try/catch, ca in codul sincron.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Promise = obiect pentru un rezultat care va veni mai tarziu
// setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
// => = functie sageata (arrow function): (parametri) => corpul functiei
const intarziere = (ms, valoare) => new Promise(r => setTimeout(() => r(valoare), ms));

// async = functia lucreaza asincron si intoarce un Promise
// function = defineste o functie (bloc de cod reutilizabil)
// pregatesteCafea = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function pregatesteCafea() {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("Fierb apa...");
  // await = asteapta rezultatul unui Promise
  // intarziere(...) = apeleaza functia intarziere, definita in acest exemplu
  await intarziere(500);
  afiseazaRezultat("Pun cafeaua...");
  const cafea = await intarziere(500, "☕ Cafea gata");
  // return = intoarce rezultatul functiei si o opreste
  return cafea;
}
// main = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function main() {
  // try = bloc de cod testat pentru erori
  try {
    // pregatesteCafea(...) = apeleaza functia pregatesteCafea, definita in acest exemplu
    afiseazaRezultat(await pregatesteCafea());
    // throw = arunca (genereaza) o eroare proprie
    // Error = obiect eroare (are name si message)
    throw new Error("lapte lipsă");
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (e) {
    // .message = mesajul erorii
    afiseazaRezultat("Eroare prinsă:", e.message);
  }
}
// main(...) = apeleaza functia main, definita in acest exemplu
main();
