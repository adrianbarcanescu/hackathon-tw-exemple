// 082 - Apelarea functiilor: Apelul unei functii: ca functie simpla, ca metoda a unui obiect (this = obiectul) sau cu new, ca si constructor (this = obiectul nou).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// f = numele functiei/metodei definite aici; in paranteze sunt parametrii
function f() {
  // return = intoarce rezultatul functiei si o opreste
  // this = obiectul curent (cel care apeleaza codul)
  // window = obiectul fereastra browserului (obiectul global)
  // typeof = intoarce tipul unei valori, ca text
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  return this === window ? "window" : typeof this;
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// f(...) = apeleaza functia f, definita in acest exemplu
afiseazaRezultat("funcție simplă, this =", f());

// const = declara o constanta (nu poate fi reatribuita)
const obiect = {
  nume: "obiect",
  metoda() {
    // .nume = proprietate/metoda definita in acest exemplu
    return this.nume;
  }
};
// .metoda = proprietate a obiectului
afiseazaRezultat("ca metodă, this =", obiect.metoda());

// Constructor = numele functiei/metodei definite aici; in paranteze sunt parametrii
function Constructor(x) {
  // .x = coordonata x
  this.x = x;
}
// new = creeaza un obiect nou cu ajutorul unui constructor
// Constructor(...) = apeleaza functia Constructor, definita in acest exemplu
const nou = new Constructor(5);
afiseazaRezultat("cu new, this = obiect nou cu x =", nou.x);
