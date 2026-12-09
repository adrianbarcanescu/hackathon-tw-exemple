// 081 - Parametrii functiilor: Parametri: valori implicite, parametrul rest (...), obiectul arguments. Primitivele se transmit prin valoare, obiectele prin referinta.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// salut = numele functiei/metodei definite aici; in paranteze sunt parametrii
function salut(nume = "vizitator", salutare = "Bună") {
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // return = intoarce rezultatul functiei si o opreste
  return `${salutare}, ${nume}!`;
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// salut(...) = apeleaza functia salut, definita in acest exemplu
afiseazaRezultat(salut(), salut("Ana", "Salut"));

// suma = numele functiei/metodei definite aici; in paranteze sunt parametrii
// .numere = proprietate a obiectului
// ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele intr-un
// tablou
function suma(...numere) {
  // .reduce(f, initial) = reduce tabloul la o singura valoare
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  return numere.reduce((s, x) => s + x, 0);
}
// suma(...) = apeleaza functia suma, definita in acest exemplu
afiseazaRezultat("rest:", suma(1, 2, 3, 4));

// maxim = numele functiei/metodei definite aici; in paranteze sunt parametrii
function maxim() {
  // Math = obiect cu constante si functii matematice
  // .max(...) = cea mai mare valoare
  // .arguments = argumentele functiei
  return Math.max(...arguments);
} // arguments: toate argumentele
// maxim(...) = apeleaza functia maxim, definita in acest exemplu
afiseazaRezultat("arguments:", maxim(4, 9, 2));

// modifica = numele functiei/metodei definite aici; in paranteze sunt parametrii
function modifica(n, obj) {
  n = 100;
  // .x = coordonata x
  obj.x = 100;
}
// let = declara o variabila vizibila doar in blocul { } curent
let n = 1;
// const = declara o constanta (nu poate fi reatribuita)
const o = { x: 1 };
// modifica(...) = apeleaza functia modifica, definita in acest exemplu
modifica(n, o);
afiseazaRezultat("după modificare: n =", n, "(valoare) | o.x =", o.x, "(referință)");
