// 137 - Metoda JSON.stringify(): JSON.stringify(valoare, replacer, spatii) transforma un obiect in text JSON. replacer filtreaza cheile; al treilea argument indenteaza rezultatul pentru lizibilitate.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
const obj = { nume: "Ana", varsta: 25, parola: "secret", data: new Date(2025, 0, 1) };
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .stringify(obiect) = transforma obiectul in text JSON
afiseazaRezultat(JSON.stringify(obj));
afiseazaRezultat(JSON.stringify(obj, ["nume", "varsta"])); // doar anumite chei
// undefined = variabila fara valoare atribuita
// => = functie sageata (arrow function): (parametri) => corpul functiei
// === = egalitate stricta (aceeasi valoare si acelasi tip)
// conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
afiseazaRezultat(JSON.stringify(obj, (k, v) => (k === "parola" ? undefined : v), 2)); // fara parola, indentat
// true = valoarea booleana adevarat
afiseazaRezultat(JSON.stringify([1, "doi", true]));
// Functiile se pot salva convertindu-le mai intai in text
const cuFn = {
  // function = defineste o functie (bloc de cod reutilizabil)
  f: function (x) {
    // return = intoarce rezultatul functiei si o opreste
    return x + 1;
  }
};
// .f = proprietate/metoda definita in acest exemplu
// .toString() = transforma valoarea in text
cuFn.f = cuFn.f.toString();
afiseazaRezultat(JSON.stringify(cuFn));
