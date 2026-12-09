// 091 - Promisiuni (promises): Un Promise reprezinta un rezultat viitor: pending -> fulfilled (resolve) sau rejected (reject). then() primeste rezultatul, catch() eroarea; Promise.all asteapta mai multe promisiuni.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// aruncaMoneda = numele functiei/metodei definite aici; in paranteze sunt parametrii
function aruncaMoneda() {
  // return = intoarce rezultatul functiei si o opreste
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Promise = obiect pentru un rezultat care va veni mai tarziu
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  return new Promise((resolve, reject) => {
    // setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
    // Math = obiect cu constante si functii matematice
    // .random() = numar aleator intre 0 (inclusiv) si 1 (exclusiv)
    // Error = obiect eroare (are name si message)
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    setTimeout(() => (Math.random() > 0.5 ? resolve("cap") : reject(new Error("pajură"))), 500);
  });
}
// joaca = numele functiei/metodei definite aici; in paranteze sunt parametrii
function joaca() {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("Aruncăm...");
  // aruncaMoneda(...) = apeleaza functia aruncaMoneda, definita in acest exemplu
  aruncaMoneda()
    // .then(f) = ruleaza f cand Promise-ul se rezolva cu succes
    .then(r => afiseazaRezultat("Succes:", r))
    // .catch(f) = ruleaza f cand Promise-ul esueaza
    // .message = mesajul erorii
    .catch(e => afiseazaRezultat("Eșec:", e.message))
    // .finally(f) = ruleaza f la final, indiferent de rezultat
    .finally(() => afiseazaRezultat("—"));
}
// joaca(...) = apeleaza functia joaca, definita in acest exemplu
joaca();
// .all(promisiuni) = asteapta toate promisiunile
// .resolve(x) = rezolva Promise-ul cu succes
Promise.all([Promise.resolve(1), new Promise(r => setTimeout(() => r(2), 300))]).then(v =>
  afiseazaRezultat("Promise.all:", v)
);
