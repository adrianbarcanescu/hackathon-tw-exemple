// 113 - Evenimente de timp: setTimeout(functie, ms) ruleaza o data dupa o intarziere; setInterval(functie, ms) repeta. clearTimeout / clearInterval le opresc. Exemplu: ceas digital si cronometru cu intarziere.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// setInterval(functie, ms) = ruleaza functia repetat, la fiecare ms milisecunde
// => = functie sageata (arrow function): (parametri) => corpul functiei
const ceas = setInterval(() => {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  // .toLocaleTimeString() = ora formatata dupa limba locala
  document.getElementById("ceas").textContent = new Date().toLocaleTimeString("ro-RO");
}, 1000);
// let = declara o variabila vizibila doar in blocul { } curent
let t;
// function = defineste o functie (bloc de cod reutilizabil)
// porneste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function porneste() {
  // setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
  // alert(text) = afiseaza o fereastra de alerta
  t = setTimeout(() => alert("Au trecut 3 secunde!"), 3000);
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("temporizator pornit");
}
// anuleaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function anuleaza() {
  // clearTimeout(id) = anuleaza un setTimeout
  clearTimeout(t);
  afiseazaRezultat("temporizator anulat");
}
