// 089 - Functii callback: Un callback este o functie transmisa ca argument altei functii, care o apeleaza mai tarziu (ex. dupa un calcul sau un eveniment).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// afiseaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afiseaza(rezultat) {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("Rezultat:", rezultat);
}

// calculeaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function calculeaza(a, b, callback) {
  // const = declara o constanta (nu poate fi reatribuita)
  const suma = a + b;
  callback(suma); // apeleaza functia primita
}
// calculeaza(...) = apeleaza functia calculeaza, definita in acest exemplu
calculeaza(5, 5, afiseaza);

// Callback-uri in metode de tablou si in temporizatoare
// .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
// => = functie sageata (arrow function): (parametri) => corpul functiei
afiseazaRezultat([1, 2, 3].map(x => x * x));
// setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
setTimeout(() => afiseazaRezultat("Callback apelat după 1 secundă"), 1000);
