// 044 - Operatorul typeof: typeof intoarce tipul unei valori ca sir. Atentie: typeof null este "object", iar pentru tablouri se foloseste Array.isArray(). constructor arata functia care a creat obiectul.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const valori = {
  '"Ion"': "Ion",
  3.14: 3.14,
  // NaN = Not a Number, rezultatul unei operatii numerice invalide
  NaN: NaN,
  // false = valoarea booleana fals
  false: false,
  "[1,2]": [1, 2],
  "{}": {},
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  "new Date()": new Date(),
  // function = defineste o functie (bloc de cod reutilizabil)
  "function(){}": function () {},
  // null = valoare goala, setata intentionat
  null: null,
  // undefined = variabila fara valoare atribuita
  undefined: undefined
};
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
// .entries() = perechile [cheie, valoare]
for (const [eticheta, v] of Object.entries(valori))
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // typeof = intoarce tipul unei valori, ca text
  afiseazaRezultat(`typeof ${eticheta} =`, typeof v);
// Array = constructorul tablourilor
// .isArray(x) = true daca x este tablou
afiseazaRezultat("Array.isArray([1,2]):", Array.isArray([1, 2]));
// .constructor = functia care a creat obiectul
// .name = numele
afiseazaRezultat("constructor:", [].constructor.name, new Date().constructor.name);
