// 050 - Ridicarea declaratiilor (hoisting): Hoisting: declaratiile sunt "ridicate" la inceputul domeniului. var este ridicat cu valoarea undefined; let/const sunt ridicate, dar inaccesibile inainte de declarare; declaratiile de functii pot fi apelate inainte de a fi scrise.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("var înainte de declarare:", x); // undefined, nu eroare
// var = declara o variabila (stil vechi, vizibila in toata functia)
var x = 5;

// try = bloc de cod testat pentru erori
try {
  afiseazaRezultat(y);
// catch = bloc care trateaza eroarea aparuta in try
} catch (e) {
  // .name = numele
  afiseazaRezultat("let înainte de declarare:", e.name);
}
// let = declara o variabila vizibila doar in blocul { } curent
let y = 5;

// dublu(...) = apeleaza functia dublu, definita in acest exemplu
afiseazaRezultat("funcție apelată înainte:", dublu(4));
// function = defineste o functie (bloc de cod reutilizabil)
// dublu = numele functiei/metodei definite aici; in paranteze sunt parametrii
function dublu(n) {
  // return = intoarce rezultatul functiei si o opreste
  return n * 2;
}
