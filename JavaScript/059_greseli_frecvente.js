// 059 - Greseli frecvente: Greseli frecvente: = in loc de === in if, comparatii intre tipuri, 0.1 + 0.2, siruri sparte pe linii, ; dupa if, return pe linie separata, accesarea tablourilor cu indice-nume.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let x = 0;
// if = executa blocul doar daca conditia este adevarata
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
if ((x = 10)) afiseazaRezultat("GREȘIT: if (x = 10) atribuie și este mereu adevărat; x =", x);
x = 0;
// === = egalitate stricta (aceeasi valoare si acelasi tip)
if (x === 10) afiseazaRezultat("nu se afișează");
// else = blocul executat cand conditia din if este falsa
else afiseazaRezultat("CORECT: if (x === 10) este fals");

afiseazaRezultat(
  "0.1 + 0.2 === 0.3:",
  0.1 + 0.2 === 0.3,
  "→ soluție:",
  // Math = obiect cu constante si functii matematice
  // .abs(x) = valoarea absoluta
  // Number(x) = converteste x in numar
  // .EPSILON = cea mai mica diferenta dintre doua numere reprezentabile
  Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON
);

// function = defineste o functie (bloc de cod reutilizabil)
// gresit = numele functiei/metodei definite aici; in paranteze sunt parametrii
function gresit() {
  // return = intoarce rezultatul functiei si o opreste
  return; // ; este inserat automat aici!
  ("valoare");
}
// gresit(...) = apeleaza functia gresit, definita in acest exemplu
afiseazaRezultat("return pe linie separată întoarce:", gresit());

// const = declara o constanta (nu poate fi reatribuita)
const persoana = [];
persoana["nume"] = "Ion"; // nu adauga un element de tablou
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("length după persoana['nume']:", persoana.length);
