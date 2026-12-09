// 063 - JavaScript ES5: ES5 (2009) a adus: "use strict", String.trim, Array.isArray, forEach/map/filter/reduce, JSON.parse/stringify, Date.now, getteri si setteri, Object.keys, Object.defineProperty.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .trim() = elimina spatiile de la inceput si sfarsit
afiseazaRezultat("trim:", "[" + "  Salut  ".trim() + "]");
// Array = constructorul tablourilor
// .isArray(x) = true daca x este tablou
afiseazaRezultat("isArray:", Array.isArray([1, 2]));
afiseazaRezultat(
  "map/filter/reduce:",
  [1, 2, 3, 4]
    // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
    // function = defineste o functie (bloc de cod reutilizabil)
    .map(function (x) {
      // return = intoarce rezultatul functiei si o opreste
      return x * 2;
    })
    // .filter(f) = tablou nou doar cu elementele pentru care f intoarce true
    .filter(function (x) {
      return x > 2;
    })
    // .reduce(f, initial) = reduce tabloul la o singura valoare
    .reduce(function (s, x) {
      return s + x;
    }, 0)
);
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .stringify(obiect) = transforma obiectul in text JSON
afiseazaRezultat("JSON:", JSON.stringify({ a: 1 }));
// Date = obiect pentru lucrul cu date calendaristice si ore
// .now() = momentul curent, in milisecunde
afiseazaRezultat("Date.now:", Date.now());
// var = declara o variabila (stil vechi, vizibila in toata functia)
var o = {
  _x: 1,
  // get = defineste o metoda citita ca o proprietate (getter)
  // x = numele functiei/metodei definite aici; in paranteze sunt parametrii
  get x() {
    // this = obiectul curent (cel care apeleaza codul)
    // ._x = proprietate/metoda definita in acest exemplu
    return this._x;
  },
  // set = defineste o metoda apelata la atribuirea unei proprietati (setter)
  set x(v) {
    this._x = v * 10;
  }
};
// .x = coordonata x
o.x = 5;
afiseazaRezultat("getter/setter:", o.x);
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
// .keys() = cheile (numele proprietatilor)
afiseazaRezultat("Object.keys:", Object.keys({ a: 1, b: 2 }));
