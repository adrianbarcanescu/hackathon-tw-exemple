// 090 - Programare asincrona: Codul asincron ruleaza mai tarziu, fara sa blocheze restul: setTimeout, setInterval, evenimente, incarcarea resurselor. Ordinea de executie nu este ordinea din cod.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("1. început");
// setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
// => = functie sageata (arrow function): (parametri) => corpul functiei
setTimeout(() => afiseazaRezultat("3. după 0,5 s (asincron)"), 500);
afiseazaRezultat("2. sfârșitul codului sincron");

// let = declara o variabila vizibila doar in blocul { } curent
let n = 0;
// const = declara o constanta (nu poate fi reatribuita)
// setInterval(functie, ms) = ruleaza functia repetat, la fiecare ms milisecunde
const id = setInterval(() => {
  // ++ / -- = creste / scade valoarea cu 1
  afiseazaRezultat("interval", ++n);
  // if = executa blocul doar daca conditia este adevarata
  // clearInterval(id) = opreste un setInterval
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  if (n === 3) clearInterval(id); // opreste repetarea
}, 700);
