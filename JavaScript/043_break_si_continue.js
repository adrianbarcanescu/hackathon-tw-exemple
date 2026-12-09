// 043 - Break si continue: break iese imediat din bucla (sau din switch); continue sare la urmatoarea iteratie. Etichetele (label:) permit iesirea dintr-o bucla exterioara.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// for = bucla care repeta un bloc de cod
// let = declara o variabila vizibila doar in blocul { } curent
// ++ / -- = creste / scade valoarea cu 1
for (let i = 0; i < 10; i++) {
  // if = executa blocul doar daca conditia este adevarata
  // continue = sare la urmatoarea repetare a buclei
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  if (i === 3) continue; // sare peste 3
  // break = iese din bucla sau din switch
  if (i === 6) break; // se opreste la 6
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("i =", i);
}
exterior: for (let a = 1; a <= 3; a++) {
  for (let b = 1; b <= 3; b++) {
    if (a * b === 4) {
      afiseazaRezultat("ieșim din ambele bucle la", a, b);
      break exterior;
    }
  }
}
