// 051 - Modul strict (use strict): "use strict"; activeaza modul strict: erorile silentioase devin erori reale (ex. variabile nedeclarate, parametri duplicati, scriere in proprietati read-only).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// nestrict = numele functiei/metodei definite aici; in paranteze sunt parametrii
function nestrict() {
  neDeclarata1 = 5;
  // return = intoarce rezultatul functiei si o opreste
  return "nestrict: variabila a devenit globală";
}
// strict = numele functiei/metodei definite aici; in paranteze sunt parametrii
function strict() {
  "use strict";
  // try = bloc de cod testat pentru erori
  try {
    neDeclarata2 = 5;
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (e) {
    // .name = numele
    // .message = mesajul erorii
    return "strict: " + e.name + " – " + e.message;
  }
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// nestrict(...) = apeleaza functia nestrict, definita in acest exemplu
afiseazaRezultat(nestrict());
// strict(...) = apeleaza functia strict, definita in acest exemplu
afiseazaRezultat(strict());
// thisStrict = numele functiei/metodei definite aici; in paranteze sunt parametrii
function thisStrict() {
  "use strict";
  // this = obiectul curent (cel care apeleaza codul)
  return this;
}
// thisStrict(...) = apeleaza functia thisStrict, definita in acest exemplu
afiseazaRezultat("this într-o funcție strictă:", thisStrict());
