// 093 - DOM HTML: DOM (Document Object Model) reprezinta pagina ca un arbore de obiecte. JavaScript poate citi si modifica elementele, atributele, stilurile si evenimentele.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// Arborele DOM al listei, afisat recursiv
// function = defineste o functie (bloc de cod reutilizabil)
// arbore = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arbore(nod, nivel = 0) {
  // let = declara o variabila vizibila doar in blocul { } curent
  let linie =
    // .repeat(n) = repeta textul de n ori
    "  ".repeat(nivel) +
    // .nodeType = tipul nodului (1 = element, 3 = text)
    // === = egalitate stricta (aceeasi valoare si acelasi tip)
    (nod.nodeType === 1
      // .nodeName = numele nodului (tagul, cu litere mari)
      // .toLowerCase() = transforma textul in litere mici
      ? "<" + nod.nodeName.toLowerCase() + ">"
      // .nodeValue = valoarea nodului (textul, pentru noduri text)
      // .trim() = elimina spatiile de la inceput si sfarsit
      : '"' + nod.nodeValue.trim() + '"');
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat(linie);
  // for = bucla care repeta un bloc de cod
  // const = declara o constanta (nu poate fi reatribuita)
  // of = parcurge valorile unui obiect iterabil in for...of
  // .childNodes = lista tuturor nodurilor copil
  for (const copil of nod.childNodes)
    // if = executa blocul doar daca conditia este adevarata
    // && = SI logic
    // || = SAU logic
    if (copil.nodeType === 1 || (copil.nodeType === 3 && copil.nodeValue.trim()))
      // arbore(...) = apeleaza functia arbore, definita in acest exemplu
      arbore(copil, nivel + 1);
}
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
arbore(document.getElementById("exemplu"));
